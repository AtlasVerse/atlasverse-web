/**
 * Prints the SQL that copies the character registry into the database.
 * Usage: npm run db:characters > characters.sql, then run it against the
 * database (Supabase SQL editor, psql, or the Supabase MCP tools).
 */
import { listCharacters } from '@/core/characters/registry';
import { buildCharacterSyncSql } from '@/db/character-sync';

process.stdout.write(buildCharacterSyncSql(listCharacters({ includeInactive: true })));
