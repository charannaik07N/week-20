'use client';

import React from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockDashboardData } from '@/dev/mock/dashboard';
import { mockInvoices } from '@/dev/mock/invoices';
import { mockPayments } from '@/dev/mock/payments';
import { formatCurrency, formatDate } from '@/lib/utils';
import {
  DollarSign,
  Clock,
  CheckCircle,
  AlertCircle,
  Plus,
  UserPlus,
  FileSpreadsheet,
  ArrowUpRight,
  TrendingUp,
  CreditCard,
  Building2,
  Calendar
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from 'recharts';

export default function AdminDashboardPage() {
  const { kpis, revenueTrend, invoiceStatusBreakdown, recentActivity } = mockDashboardData;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 font-heading">
              Executive Financial Overview
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Nexus Corporate Services B2B Revenue, Outstanding Balances & Payment Processing
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <Link href="/admin/invoices/create">
              <Button size="sm" className="shadow-enterprise">
                <Plus className="mr-1.5 h-4 w-4" />
                Create Invoice
              </Button>
            </Link>
            <Link href="/admin/clients">
              <Button variant="outline" size="sm">
                <UserPlus className="mr-1.5 h-4 w-4" />
                Add Client
              </Button>
            </Link>
          </div>
        </div>

        {/* Top KPI Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Total Revenue */}
          <Card className="hover:border-blue-200 dark:hover:border-blue-900 transition-all">
            <div className="flex items-center justify-between pb-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Revenue</span>
              <div className="p-2 rounded-[10px] bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                <DollarSign className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 font-heading">
                {formatCurrency(kpis.totalRevenue)}
              </div>
              <div className="flex items-center space-x-1 mt-1 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                <TrendingUp className="h-3.5 w-3.5" />
                <span>+14.2% vs last quarter</span>
              </div>
            </div>
          </Card>

          {/* Card 2: Outstanding Balance */}
          <Card className="hover:border-amber-200 dark:hover:border-amber-900 transition-all">
            <div className="flex items-center justify-between pb-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Outstanding Balance</span>
              <div className="p-2 rounded-[10px] bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
                <Clock className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 font-heading">
                {formatCurrency(kpis.outstandingBalance)}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {kpis.pendingInvoicesCount} Pending &bull; {kpis.overdueInvoicesCount} Overdue
              </p>
            </div>
          </Card>

          {/* Card 3: Paid This Month */}
          <Card className="hover:border-emerald-200 dark:hover:border-emerald-900 transition-all">
            <div className="flex items-center justify-between pb-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Paid This Month</span>
              <div className="p-2 rounded-[10px] bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                <CheckCircle className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 font-heading">
                {formatCurrency(kpis.paidThisMonth)}
              </div>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1 font-medium">
                100% via Stripe Checkout
              </p>
            </div>
          </Card>

          {/* Card 4: Active Clients */}
          <Card className="hover:border-slate-300 dark:hover:border-slate-700 transition-all">
            <div className="flex items-center justify-between pb-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Active Corporate Clients</span>
              <div className="p-2 rounded-[10px] bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                <Building2 className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 font-heading">
                {kpis.activeClientsCount} Companies
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Fortune 500 & Enterprise B2B
              </p>
            </div>
          </Card>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Trend Chart */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Revenue & Outstanding Trend</CardTitle>
                <CardDescription>Monthly B2B billing and collection performance</CardDescription>
              </div>
              <Link href="/admin/revenue" className="text-xs font-medium text-blue-600 hover:underline dark:text-blue-400 flex items-center">
                Detailed Report
                <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
              </Link>
            </CardHeader>
            <CardContent>
              <div className="h-72 w-full pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                    <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#64748b' }} tickFormatter={(v) => `$${v/1000}k`} />
                    <Tooltip
                      formatter={(val) => [`$${val.toLocaleString()}`, 'Amount']}
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '10px', color: '#fff', fontSize: '12px' }}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Status Breakdown Donut Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Invoice Status Distribution</CardTitle>
              <CardDescription>Breakdown by payment status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-52 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={invoiceStatusBreakdown}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {invoiceStatusBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '10px', color: '#fff', fontSize: '12px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                {invoiceStatusBreakdown.map((s) => (
                  <div key={s.name} className="flex items-center space-x-2 text-xs">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                    <span className="text-slate-600 dark:text-slate-400 font-medium">{s.name}:</span>
                    <span className="font-semibold text-slate-900 dark:text-slate-100">{s.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Section: Recent Payments & Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Payments Table */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recent Processed Payments</CardTitle>
                <CardDescription>Stripe Checkout & ACH transfers</CardDescription>
              </div>
              <Link href="/admin/invoices" className="text-xs font-medium text-blue-600 hover:underline dark:text-blue-400">
                View All Invoices
              </Link>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 font-semibold">
                      <th className="pb-2">Company</th>
                      <th className="pb-2">Invoice ID</th>
                      <th className="pb-2">Amount</th>
                      <th className="pb-2">Method</th>
                      <th className="pb-2 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                    {mockPayments.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="py-3 font-semibold text-slate-900 dark:text-slate-100">{p.company_name}</td>
                        <td className="py-3 font-mono text-slate-600 dark:text-slate-400">{p.invoice_id}</td>
                        <td className="py-3 font-semibold text-slate-900 dark:text-slate-100">{formatCurrency(p.amount)}</td>
                        <td className="py-3 text-slate-500">{p.payment_method}</td>
                        <td className="py-3 text-right">
                          <Badge status={p.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Activity Stream */}
          <Card>
            <CardHeader>
              <CardTitle>Audit & System Activity</CardTitle>
              <CardDescription>Real-time security and billing events</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentActivity.map((act) => (
                  <div key={act.id} className="flex items-start space-x-3 p-2 rounded-[10px] hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                    <div className="p-1.5 rounded-full bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400 shrink-0 mt-0.5">
                      <CreditCard className="h-3.5 w-3.5" />
                    </div>
                    <div className="flex-1 text-xs">
                      <p className="font-semibold text-slate-900 dark:text-slate-100">
                        {act.action} &bull; <span className="font-mono text-blue-600 dark:text-blue-400">{act.target}</span>
                      </p>
                      <p className="text-slate-500 dark:text-slate-400 text-[11px]">{act.user} - {act.amount}</p>
                      <span className="text-[10px] text-slate-400 mt-0.5 block">{act.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-center mt-3">
                <Link href="/admin/audit-logs" className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400">
                  Full Audit Log &rarr;
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
