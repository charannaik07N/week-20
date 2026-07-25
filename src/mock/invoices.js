export const mockInvoices = [
  {
    id: "INV-2026-001",
    client_id: "cli_101",
    company_name: "Acme Enterprise Solutions",
    contact_name: "Sarah Jenkins",
    contact_email: "sarah.j@acme-corp.com",
    issue_date: "2026-07-01",
    due_date: "2026-07-31",
    status: "pending",
    subtotal: 12500.00,
    tax_amount: 2000.00,
    discount_amount: 0.00,
    total_amount: 14500.00,
    notes: "Payment due within 30 days. Please transfer directly to Nexus Corporate Services Chase Operating Account.",
    items: [
      { id: "item_1", description: "Q3 Strategic IT Architecture Advisory Services", quantity: 1, unit_price: 8500.00, amount: 8500.00 },
      { id: "item_2", description: "Zero Trust Security Assessment & RBAC Audit", quantity: 1, unit_price: 4000.00, amount: 4000.00 }
    ],
    pdf_url: "/api/download?type=invoice&id=INV-2026-001",
    created_at: "2026-07-01T10:00:00Z"
  },
  {
    id: "INV-2026-002",
    client_id: "cli_102",
    company_name: "Apex Healthcare Systems",
    contact_name: "Marcus Vance",
    contact_email: "marcus.v@apexhealth.org",
    issue_date: "2026-06-15",
    due_date: "2026-07-15",
    status: "overdue",
    subtotal: 25000.00,
    tax_amount: 3900.00,
    discount_amount: 0.00,
    total_amount: 28900.00,
    notes: "Overdue Notice: Late payment penalty of 1.5% monthly applies after due date.",
    items: [
      { id: "item_3", description: "HIPAA Cloud Migration Strategy & Technical Roadmap", quantity: 1, unit_price: 18000.00, amount: 18000.00 },
      { id: "item_4", description: "Enterprise Data Pipeline Integration & Security", quantity: 1, unit_price: 7000.00, amount: 7000.00 }
    ],
    pdf_url: "/api/download?type=invoice&id=INV-2026-002",
    created_at: "2026-06-15T11:20:00Z"
  },
  {
    id: "INV-2026-003",
    client_id: "cli_103",
    company_name: "Vertex Dynamics Technologies",
    contact_name: "Elena Rostova",
    contact_email: "elena@vertexdynamics.io",
    issue_date: "2026-07-10",
    due_date: "2026-08-10",
    status: "paid",
    subtotal: 45000.00,
    tax_amount: 5000.00,
    discount_amount: 2000.00,
    total_amount: 48000.00,
    notes: "Thank you for your business. Payment received in full on July 12, 2026.",
    items: [
      { id: "item_5", description: "Full-Stack Microservices Architecture Modernization", quantity: 1, unit_price: 35000.00, amount: 35000.00 },
      { id: "item_6", description: "Kubernetes & CI/CD Pipeline Automation", quantity: 1, unit_price: 10000.00, amount: 10000.00 }
    ],
    pdf_url: "/api/download?type=invoice&id=INV-2026-003",
    created_at: "2026-07-10T15:00:00Z"
  },
  {
    id: "INV-2026-004",
    client_id: "cli_104",
    company_name: "Horizon Capital Management",
    contact_name: "David Miller",
    contact_email: "david@horizoncap.com",
    issue_date: "2026-07-05",
    due_date: "2026-08-05",
    status: "pending",
    subtotal: 38000.00,
    tax_amount: 4000.00,
    discount_amount: 0.00,
    total_amount: 42000.00,
    notes: "Financial consulting invoice for Q3 risk management audit.",
    items: [
      { id: "item_7", description: "Algorithmic Risk Management Audit & Compliance", quantity: 1, unit_price: 28000.00, amount: 28000.00 },
      { id: "item_8", description: "Executive Board Financial Dashboard Implementation", quantity: 1, unit_price: 10000.00, amount: 10000.00 }
    ],
    pdf_url: "/api/download?type=invoice&id=INV-2026-004",
    created_at: "2026-07-05T09:15:00Z"
  },
  {
    id: "INV-2026-005",
    client_id: "cli_105",
    company_name: "Strata Global Logistics",
    contact_name: "Rachel Chang",
    contact_email: "rachel@strataglobal.com",
    issue_date: "2026-07-20",
    due_date: "2026-08-20",
    status: "draft",
    subtotal: 8000.00,
    tax_amount: 500.00,
    discount_amount: 0.00,
    total_amount: 8500.00,
    notes: "Draft invoice for upcoming logistics optimization project.",
    items: [
      { id: "item_9", description: "Supply Chain Analytics Consulting - Initial Discovery", quantity: 1, unit_price: 8000.00, amount: 8000.00 }
    ],
    pdf_url: "/api/download?type=invoice&id=INV-2026-005",
    created_at: "2026-07-20T14:40:00Z"
  }
];
