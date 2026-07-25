'use client';

import React from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockInvoices } from '@/dev/mock/invoices';
import { mockPayments } from '@/dev/mock/payments';
import { formatCurrency, formatDate } from '@/lib/utils';
import {
  CreditCard,
  Download,
  FileText,
  Clock,
  CheckCircle,
  ArrowRight,
  ShieldCheck,
  Building2
} from 'lucide-react';

export default function ClientDashboardPage() {
  const acmeInvoices = mockInvoices.filter((i) => i.client_id === 'cli_101' || i.company_name.includes('Acme'));
  const pendingInvoice = acmeInvoices.find((i) => i.status === 'pending') || acmeInvoices[0];

  const totalOutstanding = acmeInvoices
    .filter((i) => i.status === 'pending' || i.status === 'overdue')
    .reduce((acc, i) => acc + i.total_amount, 0);

  const totalPaid = 128000.00;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 font-heading">
                Client Billing Portal
              </h1>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 font-semibold px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                Acme Enterprise Solutions
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Nexus Corporate Services Account #CLI-101 &bull; Account Executive: Sarah Jenkins
            </p>
          </div>

          {pendingInvoice && (
            <Link href={`/payment/checkout/${pendingInvoice.id}`}>
              <Button className="shadow-enterprise">
                <CreditCard className="mr-1.5 h-4 w-4" />
                Pay Outstanding ({formatCurrency(pendingInvoice.total_amount)})
              </Button>
            </Link>
          )}
        </div>

        {/* Client KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card>
            <div className="flex items-center justify-between pb-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Outstanding Balance</span>
              <div className="p-2 rounded-[10px] bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400">
                <Clock className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 font-heading">
                {formatCurrency(totalOutstanding)}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Due by {formatDate(pendingInvoice?.due_date)}
              </p>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between pb-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Paid (YTD)</span>
              <div className="p-2 rounded-[10px] bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
                <CheckCircle className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 font-heading">
                {formatCurrency(totalPaid)}
              </div>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1">
                All receipts verified
              </p>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between pb-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Upcoming Due Date</span>
              <div className="p-2 rounded-[10px] bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                <FileText className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-2">
              <div className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 font-heading">
                {formatDate(pendingInvoice?.due_date)}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Invoice {pendingInvoice?.id}
              </p>
            </div>
          </Card>
        </div>

        {/* Action Callout Banner for Pending Invoice */}
        {pendingInvoice && (
          <Card className="border-blue-200 bg-blue-50/50 dark:border-blue-900/60 dark:bg-blue-950/20 p-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-600 text-white px-2 py-0.5 rounded-full">
                  Action Required
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 font-heading">
                  Invoice {pendingInvoice.id} is Pending Payment
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {pendingInvoice.notes} &bull; Total Amount: <strong>{formatCurrency(pendingInvoice.total_amount)}</strong>
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Link href={`/client/invoices/${pendingInvoice.id}`}>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </Link>
                <Link href={`/payment/checkout/${pendingInvoice.id}`}>
                  <Button size="sm">
                    Pay Now via Stripe
                    <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        )}

        {/* My Invoices Summary Table */}
        <Card className="p-0 overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-sm text-slate-900 dark:text-slate-100">My Recent Invoices</h3>
              <p className="text-xs text-slate-500">View and download official statements</p>
            </div>
            <Link href="/client/invoices" className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400">
              View All Invoices &rarr;
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 font-semibold text-slate-600 dark:text-slate-400 uppercase">
                <tr>
                  <th className="py-3 px-4">Invoice #</th>
                  <th className="py-3 px-4">Issue Date</th>
                  <th className="py-3 px-4">Due Date</th>
                  <th className="py-3 px-4">Total Amount</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {acmeInvoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-3 px-4 font-mono font-semibold text-blue-600 dark:text-blue-400">{inv.id}</td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{formatDate(inv.issue_date)}</td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{formatDate(inv.due_date)}</td>
                    <td className="py-3 px-4 font-bold text-slate-900 dark:text-slate-100">{formatCurrency(inv.total_amount)}</td>
                    <td className="py-3 px-4"><Badge status={inv.status} /></td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <Link href={`/client/invoices/${inv.id}`}>
                        <Button variant="ghost" size="sm">View</Button>
                      </Link>
                      {inv.status === 'pending' && (
                        <Link href={`/payment/checkout/${inv.id}`}>
                          <Button size="sm">Pay</Button>
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
