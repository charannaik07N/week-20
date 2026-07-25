-- Seed Data for VaultPay Financial Core (Nexus Corporate Services)

INSERT INTO public.companies (id, name, email, address, tax_id) VALUES
('c0000000-0000-0000-0000-000000000001', 'Nexus Corporate Services LLC', 'billing@nexus-corp.com', '350 Fifth Ave, New York, NY 10118', 'US-123456789')
ON CONFLICT DO NOTHING;

INSERT INTO public.clients (id, company_name, contact_name, email, phone, address, tax_id, outstanding_balance, total_paid, status) VALUES
('cli_101', 'Acme Enterprise Solutions', 'Sarah Jenkins', 'sarah.j@acme-corp.com', '+1 (212) 555-0192', '350 5th Ave, Floor 42, New York, NY 10118', 'US-984021948', 14500.00, 128000.00, 'active'),
('cli_102', 'Apex Healthcare Systems', 'Marcus Vance', 'marcus.v@apexhealth.org', '+1 (415) 555-8834', '500 Howard St, San Francisco, CA 94105', 'US-873910293', 28900.00, 245000.00, 'active'),
('cli_103', 'Vertex Dynamics Technologies', 'Elena Rostova', 'elena@vertexdynamics.io', '+1 (617) 555-3910', '100 Innovation Way, Boston, MA 02110', 'US-765109283', 0.00, 94000.00, 'active')
ON CONFLICT DO NOTHING;

INSERT INTO public.invoices (id, client_id, issue_date, due_date, status, subtotal, tax_amount, discount_amount, total_amount, notes) VALUES
('INV-2026-001', 'cli_101', '2026-07-01', '2026-07-31', 'pending', 12500.00, 2000.00, 0.00, 14500.00, 'Payment due within 30 days.'),
('INV-2026-002', 'cli_102', '2026-06-15', '2026-07-15', 'overdue', 25000.00, 3900.00, 0.00, 28900.00, 'Overdue Notice.'),
('INV-2026-003', 'cli_103', '2026-07-10', '2026-08-10', 'paid', 45000.00, 5000.00, 2000.00, 48000.00, 'Payment received in full.')
ON CONFLICT DO NOTHING;
