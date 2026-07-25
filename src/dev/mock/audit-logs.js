export const mockAuditLogs = [
  {
    id: "log_001",
    user: "Admin (admin@nexus.com)",
    role: "admin",
    action: "LOGIN_SUCCESS",
    details: "Authenticated via Email/Password",
    ip_address: "198.51.100.42",
    timestamp: "2026-07-25T07:15:10Z"
  },
  {
    id: "log_002",
    user: "Admin (admin@nexus.com)",
    role: "admin",
    action: "INVOICE_CREATED",
    details: "Created draft invoice INV-2026-005 for Strata Global Logistics",
    ip_address: "198.51.100.42",
    timestamp: "2026-07-20T14:40:00Z"
  },
  {
    id: "log_003",
    user: "Elena Rostova (elena@vertexdynamics.io)",
    role: "client",
    action: "PAYMENT_SUCCESS",
    details: "Stripe Checkout session completed for INV-2026-003 ($48,000.00)",
    ip_address: "203.0.113.195",
    timestamp: "2026-07-12T16:22:10Z"
  },
  {
    id: "log_004",
    user: "Elena Rostova (elena@vertexdynamics.io)",
    role: "client",
    action: "PDF_DOWNLOAD",
    details: "Downloaded official PDF receipt for RCP-2026-003",
    ip_address: "203.0.113.195",
    timestamp: "2026-07-12T16:25:00Z"
  },
  {
    id: "log_005",
    user: "Sarah Jenkins (sarah.j@acme-corp.com)",
    role: "client",
    action: "LOGIN_SUCCESS",
    details: "Client portal session initiated",
    ip_address: "198.51.100.88",
    timestamp: "2026-07-01T10:30:00Z"
  }
];
