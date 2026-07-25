export const mockDashboardData = {
  kpis: {
    totalRevenue: 544000.00,
    outstandingBalance: 93900.00,
    paidThisMonth: 80000.00,
    pendingInvoicesCount: 3,
    overdueInvoicesCount: 1,
    activeClientsCount: 4
  },
  revenueTrend: [
    { month: "Jan", revenue: 42000, outstanding: 12000 },
    { month: "Feb", revenue: 58000, outstanding: 15000 },
    { month: "Mar", revenue: 64000, outstanding: 18000 },
    { month: "Apr", revenue: 89000, outstanding: 22000 },
    { month: "May", revenue: 95000, outstanding: 28000 },
    { month: "Jun", revenue: 116000, outstanding: 45000 },
    { month: "Jul", revenue: 80000, outstanding: 93900 }
  ],
  invoiceStatusBreakdown: [
    { name: "Paid", value: 12, color: "#16a34a" },
    { name: "Pending", value: 3, color: "#2563eb" },
    { name: "Overdue", value: 1, color: "#dc2626" },
    { name: "Draft", value: 1, color: "#94a3b8" }
  ],
  recentActivity: [
    { id: "act_1", user: "Admin", action: "Paid Invoice", target: "INV-2026-003", amount: "$48,000.00", timestamp: "2 hours ago" },
    { id: "act_2", user: "Sarah Jenkins", action: "Viewed Invoice", target: "INV-2026-001", amount: "$14,500.00", timestamp: "5 hours ago" },
    { id: "act_3", user: "Admin", action: "Created Invoice", target: "INV-2026-005", amount: "$8,500.00", timestamp: "1 day ago" },
    { id: "act_4", user: "Marcus Vance", action: "Payment Attempt", target: "INV-2026-002", amount: "$28,900.00", timestamp: "2 days ago" }
  ]
};
