-- Row Level Security (RLS) Policy Definitions
-- (Matches policies established in schema.sql with idempotent safety checks)

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins can do all on invoices" ON public.invoices;
CREATE POLICY "Admins can do all on invoices" ON public.invoices
  FOR ALL USING (is_admin());

DROP POLICY IF EXISTS "Clients can view own invoices" ON public.invoices;
CREATE POLICY "Clients can view own invoices" ON public.invoices
  FOR SELECT USING (
    client_id IN (SELECT id FROM public.clients WHERE user_id = auth.uid())
  );

