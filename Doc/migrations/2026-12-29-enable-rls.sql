-- Blocks Supabase's public API (anon/authenticated keys) from every table in "public".
-- No policies are added on purpose: the site reads and writes only through Payload, which
-- connects as "postgres" (table owner, bypasses RLS). No data is changed.
-- Run again after adding tables. Undo one table: ALTER TABLE "x" DISABLE ROW LEVEL SECURITY;
DO $$
DECLARE t record;
BEGIN
  FOR t IN
    SELECT c.relname FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = 'public' AND c.relkind IN ('r', 'p') AND NOT c.relrowsecurity
    ORDER BY c.relname
  LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t.relname);
  END LOOP;
END $$;
