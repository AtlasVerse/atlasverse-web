-- pgvector powers similarity search over character memories.
-- pgcrypto provides gen_random_uuid() on PostgreSQL versions before 13.
CREATE EXTENSION IF NOT EXISTS vector;
--> statement-breakpoint
CREATE EXTENSION IF NOT EXISTS pgcrypto;
