'use server';

import { redirect } from '@/i18n/navigation';
import { isLocale, DEFAULT_LOCALE } from '@/i18n/locales';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function signOut(formData: FormData): Promise<void> {
  const value = formData.get('locale');
  const locale = typeof value === 'string' && isLocale(value) ? value : DEFAULT_LOCALE;
  const supabase = await createSupabaseServerClient();
  await supabase?.auth.signOut();
  redirect({ href: '/', locale });
}
