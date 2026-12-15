import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/db/schema.ts',
  out: './drizzle',
  dbCredentials: {
    // Only needed for `db:migrate`. Never commit a real value; see .env.example.
    url: process.env.DATABASE_URL ?? '',
  },
  strict: true,
  verbose: true,
});
