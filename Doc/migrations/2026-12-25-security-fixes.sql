-- Run on the live database BEFORE deploying the matching code.
-- Only adds empty, optional columns: no data is changed, and the old code keeps working.
BEGIN;
-- Needed by Payload 3.91 (admin and customer logins).
ALTER TABLE "users"     ADD COLUMN IF NOT EXISTS "reset_password_requested_at" timestamp(3) with time zone;
ALTER TABLE "customers" ADD COLUMN IF NOT EXISTS "reset_password_requested_at" timestamp(3) with time zone;
-- Saves the chosen colour in a customer's account cart.
ALTER TABLE "customers_cart" ADD COLUMN IF NOT EXISTS "color" varchar;
COMMIT;
