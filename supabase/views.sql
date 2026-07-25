-- PostgreSQL Views for Executive Analytics

CREATE OR REPLACE VIEW public.vw_executive_revenue_summary AS
SELECT
  SUM(total_amount) FILTER (WHERE status = 'paid') AS total_revenue,
  SUM(total_amount) FILTER (WHERE status IN ('pending', 'overdue')) AS total_outstanding,
  COUNT(*) FILTER (WHERE status = 'pending') AS pending_invoices_count,
  COUNT(*) FILTER (WHERE status = 'overdue') AS overdue_invoices_count
FROM public.invoices;
