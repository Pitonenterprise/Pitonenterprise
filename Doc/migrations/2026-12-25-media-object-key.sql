-- Run on the live database BEFORE deploying the matching code.
-- Needed by @payloadcms/plugin-cloud-storage 3.91 when Supabase Storage is on.
-- Adds one empty, optional column. Existing images and their links don't change.
ALTER TABLE "media" ADD COLUMN IF NOT EXISTS "_objectkey" varchar;
