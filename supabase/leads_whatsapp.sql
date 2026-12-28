-- Lets the leads table hold WhatsApp numbers from the parents' free paper
-- page (/free-paper). Run once in the Supabase SQL editor. Safe to re-run.
-- Until this runs, /free-paper still saves each lead, with the number in the
-- email column as "whatsapp:+91..." and the class in source.
ALTER TABLE leads ADD COLUMN IF NOT EXISTS phone text;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS name text;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS child_class text;
ALTER TABLE leads ALTER COLUMN email DROP NOT NULL;
CREATE INDEX IF NOT EXISTS idx_leads_phone ON leads(phone);
-- The anon INSERT-only policy from leads_schema.sql stays as it is.
