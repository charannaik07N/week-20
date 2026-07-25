-- Supabase Database Functions & Stored Procedures

CREATE OR REPLACE FUNCTION public.mark_invoice_paid(p_invoice_id TEXT, p_intent_id TEXT)
RETURNS VOID AS $$
BEGIN
  UPDATE public.invoices
  SET status = 'paid', updated_at = NOW()
  WHERE id = p_invoice_id;

  INSERT INTO public.audit_logs (role, action, details, created_at)
  VALUES ('system', 'INVOICE_PAID_FUNCTION', jsonb_build_object('invoice_id', p_invoice_id, 'intent', p_intent_id), NOW());
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
