-- Connects the schema to Supabase Auth and defines Row-Level Security policies.
--
-- Principles:
-- * Every table already has RLS enabled (0001). Tables without a policy below
--   are reachable only by the server's secret key: character_versions,
--   character_voices, collaboration_runs, approval_requests, audit_logs,
--   usage_ledger.
-- * Users can read and change only their own rows.
-- * Users may write only their own chat messages. Character replies are
--   written by the server, so a user can never forge what a character said.
-- * auth.uid() is wrapped in a sub-select so Postgres evaluates it once per
--   query instead of once per row.

-- ---------------------------------------------------------------------------
-- Link application users to Supabase Auth accounts
-- ---------------------------------------------------------------------------

ALTER TABLE public.users
  ADD CONSTRAINT users_id_auth_users_fk FOREIGN KEY (id) REFERENCES auth.users (id) ON DELETE CASCADE;
--> statement-breakpoint

CREATE OR REPLACE FUNCTION public.handle_new_auth_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  requested_locale text := NEW.raw_user_meta_data ->> 'locale';
BEGIN
  INSERT INTO public.users (id, email, locale, age_confirmed_at)
  VALUES (
    NEW.id,
    NEW.email,
    CASE WHEN requested_locale ~ '^[a-z]{2}$' THEN requested_locale ELSE 'tr' END,
    CASE WHEN NEW.raw_user_meta_data ->> 'age_confirmed' = 'true' THEN now() END
  )
  ON CONFLICT (id) DO NOTHING;

  INSERT INTO public.user_settings (user_id) VALUES (NEW.id) ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$$;
--> statement-breakpoint

REVOKE ALL ON FUNCTION public.handle_new_auth_user() FROM PUBLIC;
--> statement-breakpoint

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
--> statement-breakpoint

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_auth_user();
--> statement-breakpoint

-- ---------------------------------------------------------------------------
-- Users and settings
-- ---------------------------------------------------------------------------

CREATE POLICY users_select_own ON public.users
  FOR SELECT TO authenticated USING (id = (SELECT auth.uid()));
--> statement-breakpoint
CREATE POLICY users_update_own ON public.users
  FOR UPDATE TO authenticated USING (id = (SELECT auth.uid())) WITH CHECK (id = (SELECT auth.uid()));
--> statement-breakpoint
-- Users may change only their display name and language, never e-mail or age confirmation.
REVOKE UPDATE ON public.users FROM authenticated;
--> statement-breakpoint
GRANT UPDATE (display_name, locale) ON public.users TO authenticated;
--> statement-breakpoint

CREATE POLICY user_settings_select_own ON public.user_settings
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
--> statement-breakpoint
CREATE POLICY user_settings_update_own ON public.user_settings
  FOR UPDATE TO authenticated USING (user_id = (SELECT auth.uid())) WITH CHECK (user_id = (SELECT auth.uid()));
--> statement-breakpoint

-- ---------------------------------------------------------------------------
-- Character catalogue (public, read-only)
-- ---------------------------------------------------------------------------

CREATE POLICY characters_select_active ON public.characters
  FOR SELECT TO anon, authenticated USING (status = 'active');
--> statement-breakpoint
CREATE POLICY character_translations_select ON public.character_translations
  FOR SELECT TO anon, authenticated
  USING (EXISTS (SELECT 1 FROM public.characters c WHERE c.id = character_id AND c.status = 'active'));
--> statement-breakpoint

-- ---------------------------------------------------------------------------
-- Sessions, participants and messages
-- ---------------------------------------------------------------------------

CREATE POLICY sessions_select_own ON public.sessions
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
--> statement-breakpoint
CREATE POLICY sessions_insert_own ON public.sessions
  FOR INSERT TO authenticated WITH CHECK (user_id = (SELECT auth.uid()));
--> statement-breakpoint
CREATE POLICY sessions_update_own ON public.sessions
  FOR UPDATE TO authenticated USING (user_id = (SELECT auth.uid())) WITH CHECK (user_id = (SELECT auth.uid()));
--> statement-breakpoint
CREATE POLICY sessions_delete_own ON public.sessions
  FOR DELETE TO authenticated USING (user_id = (SELECT auth.uid()));
--> statement-breakpoint

CREATE POLICY session_participants_select_own ON public.session_participants
  FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM public.sessions s WHERE s.id = session_id AND s.user_id = (SELECT auth.uid())));
--> statement-breakpoint
CREATE POLICY session_participants_insert_own ON public.session_participants
  FOR INSERT TO authenticated
  WITH CHECK (
    invited_by_user
    AND EXISTS (SELECT 1 FROM public.sessions s WHERE s.id = session_id AND s.user_id = (SELECT auth.uid()))
    AND EXISTS (SELECT 1 FROM public.characters c WHERE c.id = character_id AND c.status = 'active')
  );
--> statement-breakpoint
CREATE POLICY session_participants_delete_own ON public.session_participants
  FOR DELETE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.sessions s WHERE s.id = session_id AND s.user_id = (SELECT auth.uid())));
--> statement-breakpoint

CREATE POLICY messages_select_own ON public.messages
  FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM public.sessions s WHERE s.id = session_id AND s.user_id = (SELECT auth.uid())));
--> statement-breakpoint
CREATE POLICY messages_insert_own_user_messages ON public.messages
  FOR INSERT TO authenticated
  WITH CHECK (
    sender_type = 'user'
    AND sender_id = (SELECT auth.uid())
    AND intent = 'chat'
    AND input_tokens IS NULL
    AND output_tokens IS NULL
    AND EXISTS (SELECT 1 FROM public.sessions s WHERE s.id = session_id AND s.user_id = (SELECT auth.uid()))
  );
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS messages_sender_rate_idx ON public.messages (sender_id, created_at);
--> statement-breakpoint

-- ---------------------------------------------------------------------------
-- Memory (users can review and delete; writing happens server-side)
-- ---------------------------------------------------------------------------

CREATE POLICY memories_select_own ON public.memories
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
--> statement-breakpoint
CREATE POLICY memories_delete_own ON public.memories
  FOR DELETE TO authenticated USING (user_id = (SELECT auth.uid()));
--> statement-breakpoint

CREATE POLICY memory_access_grants_select_own ON public.memory_access_grants
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
--> statement-breakpoint
CREATE POLICY memory_access_grants_insert_own ON public.memory_access_grants
  FOR INSERT TO authenticated WITH CHECK (user_id = (SELECT auth.uid()));
--> statement-breakpoint
CREATE POLICY memory_access_grants_update_own ON public.memory_access_grants
  FOR UPDATE TO authenticated USING (user_id = (SELECT auth.uid())) WITH CHECK (user_id = (SELECT auth.uid()));
--> statement-breakpoint

-- ---------------------------------------------------------------------------
-- Autonomous collaboration grants (users create and revoke their own)
-- ---------------------------------------------------------------------------

CREATE POLICY collaboration_grants_select_own ON public.collaboration_grants
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
--> statement-breakpoint
CREATE POLICY collaboration_grants_insert_own ON public.collaboration_grants
  FOR INSERT TO authenticated
  WITH CHECK (
    user_id = (SELECT auth.uid())
    AND EXISTS (SELECT 1 FROM public.sessions s WHERE s.id = session_id AND s.user_id = (SELECT auth.uid()))
  );
--> statement-breakpoint
CREATE POLICY collaboration_grants_update_own ON public.collaboration_grants
  FOR UPDATE TO authenticated USING (user_id = (SELECT auth.uid())) WITH CHECK (user_id = (SELECT auth.uid()));
