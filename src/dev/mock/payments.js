export const mockPayments = [
  {
    id: "pay_901",
    invoice_id: "INV-2026-003",
    client_id: "cli_103",
    company_name: "Vertex Dynamics Technologies",
    amount: 48000.00,
    payment_method: "Stripe ACH / Card",
    stripe_payment_intent_id: "pi_3Mtwx2LkdIwRJK2101vS92",
    transaction_id: "txn_884920194",
    status: "succeeded",
    receipt_url: "/api/download?type=receipt&id=RCP-2026-003",
    paid_at: "2026-07-12T16:22:10Z"
  },
  {
    id: "pay_902",
    invoice_id: "INV-2026-000",
    client_id: "cli_101",
    company_name: "Acme Enterprise Solutions",
    amount: 32000.00,
    payment_method: "Stripe Corporate Card",
    stripe_payment_intent_id: "pi_3Mtwx2LkdIwRJK2102xA34",
    transaction_id: "txn_773019284",
    status: "succeeded",
    receipt_url: "/api/download?type=receipt&id=RCP-2026-000",
    paid_at: "2026-06-28T11:05:45Z"
  },
  {
    id: "pay_903",
    invoice_id: "INV-2025-089",
    client_id: "cli_104",
    company_name: "Horizon Capital Management",
    amount: 75000.00,
    payment_method: "Stripe Wire",
    stripe_payment_intent_id: "pi_3Mtwx2LkdIwRJK2103zB56",
    transaction_id: "txn_662910483",
    status: "succeeded",
    receipt_url: "/api/download?type=receipt&id=RCP-2025-089",
    paid_at: "2026-06-15T09:40:00Z"
  }
];
