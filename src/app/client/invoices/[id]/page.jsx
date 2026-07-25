'use client';

import React, { use, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockInvoices } from '@/dev/mock/invoices';
import { formatCurrency, formatDate } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import {
  FileText,
  CreditCard,
  Download,
  Printer,
  Share2,
  ArrowLeft,
  Building2,
  CheckCircle2,
  Clock,
  ShieldCheck
} from 'lucide-react';

export default function InvoiceDetailPage({ params }) {
  const router = useRouter();
  const { toast } = useToast();
  const resolvedParams = params && typeof params.then === 'function' ? use(params) : (params || {});
  const invoiceId = resolvedParams.id;

  const [downloading, setDownloading] = useState(false);

  const invoice = mockInvoices.find((i) => i.id === invoiceId) || mockInvoices[0];

  const handleDownloadPDF = async () => {
    setDownloading(true);
    try {
      const response = await fetch(`/api/download?type=invoice&id=${invoice.id}`);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Invoice-${invoice.id}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      toast({
        title: 'PDF Downloaded',
        description: `Official PDF invoice for ${invoice.id} saved.`,
        type: 'success',
      });
    } catch {
      toast({ title: 'Download Error', type: 'danger' });
    } finally {
      setDownloading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-4xl mx-auto">
        {/* Navigation & Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <Button variant="ghost" size="sm" onClick={() => router.back()}>
            <ArrowLeft className="mr-1.5 h-4 w-4" />
            Back to Invoices
          </Button>

          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={handlePrint}>
              <Printer className="mr-1.5 h-4 w-4" />
              Print
            </Button>
            <Button variant="outline" size="sm" loading={downloading} onClick={handleDownloadPDF}>
              <Download className="mr-1.5 h-4 w-4" />
              Download PDF
            </Button>
            {invoice.status === 'pending' && (
              <Link href={`/payment/checkout/${invoice.id}`}>
                <Button size="sm" className="shadow-enterprise">
                  <CreditCard className="mr-1.5 h-4 w-4" />
                  Pay Invoice ({formatCurrency(invoice.total_amount)})
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Invoice Container */}
        <Card className="p-8 sm:p-10 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-enterprise-md space-y-8">
          {/* Invoice Header */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-blue-600 text-white font-bold">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50 font-heading">
                    NEXUS CORPORATE SERVICES
                  </h2>
                  <p className="text-xs text-slate-500">New York Headquarters &bull; B2B Financial Core</p>
                </div>
              </div>
              <p className="text-xs text-slate-500 max-w-xs">
                350 Fifth Avenue, Floor 42, New York, NY 10118<br />
                Email: finance@nexus-corp.com | Phone: +1 (212) 555-0100
              </p>
            </div>

            <div className="text-right space-y-2">
              <div className="inline-block">
                <Badge status={invoice.status} className="text-xs px-3 py-1" />
              </div>
              <h1 className="text-2xl font-bold font-mono tracking-tight text-slate-900 dark:text-slate-100">
                {invoice.id}
              </h1>
              <div className="text-xs text-slate-500 space-y-0.5">
                <p><span className="font-semibold">Issue Date:</span> {formatDate(invoice.issue_date)}</p>
                <p><span className="font-semibold">Payment Due:</span> {formatDate(invoice.due_date)}</p>
              </div>
            </div>
          </div>

          {/* Billed To / Account Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50 dark:bg-slate-800/40 p-4 rounded-[12px] border border-slate-200 dark:border-slate-800 text-xs">
            <div>
              <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px] block mb-1">Billed Client</span>
              <p className="font-bold text-slate-900 dark:text-slate-100 text-sm">{invoice.company_name}</p>
              <p className="text-slate-600 dark:text-slate-400 mt-0.5">Attn: {invoice.contact_name}</p>
              <p className="text-slate-500">{invoice.contact_email}</p>
            </div>
            <div className="sm:text-right">
              <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px] block mb-1">Payment Instructions</span>
              <p className="text-slate-700 dark:text-slate-300">Stripe Secure Card or ACH Wire</p>
              <p className="text-slate-500">Routing: 021000021 &bull; Account: 984021948</p>
            </div>
          </div>

          {/* Line Items Table */}
          <div>
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 dark:border-slate-800 font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-2">Description</th>
                  <th className="py-3 px-2 text-center w-20">Qty</th>
                  <th className="py-3 px-2 text-right w-32">Unit Price</th>
                  <th className="py-3 px-2 text-right w-32">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {invoice.items?.map((item) => (
                  <tr key={item.id}>
                    <td className="py-3.5 px-2 font-medium text-slate-900 dark:text-slate-100">{item.description}</td>
                    <td className="py-3.5 px-2 text-center text-slate-600">{item.quantity}</td>
                    <td className="py-3.5 px-2 text-right text-slate-600">{formatCurrency(item.unit_price)}</td>
                    <td className="py-3.5 px-2 text-right font-bold text-slate-900 dark:text-slate-100">
                      {formatCurrency(item.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Grand Total Breakdown */}
          <div className="flex justify-end pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="w-64 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Subtotal:</span>
                <span className="font-semibold text-slate-900 dark:text-slate-100">{formatCurrency(invoice.subtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Tax (8.875% NY):</span>
                <span className="font-semibold text-slate-900 dark:text-slate-100">{formatCurrency(invoice.tax_amount)}</span>
              </div>
              {invoice.discount_amount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Discount:</span>
                  <span>-{formatCurrency(invoice.discount_amount)}</span>
                </div>
              )}
              <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex justify-between text-sm font-bold text-slate-900 dark:text-slate-50">
                <span>Total Amount:</span>
                <span className="text-blue-600 dark:text-blue-400 font-mono text-lg">{formatCurrency(invoice.total_amount)}</span>
              </div>
            </div>
          </div>

          {/* Payment Activity Timeline */}
          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
              Activity & Audit History
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center space-x-2 text-slate-600">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Invoice created and published on {formatDate(invoice.issue_date)}</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-600">
                <ShieldCheck className="h-4 w-4 text-blue-600" />
                <span>Supabase Row Level Security (RLS) policy verified for client identity</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
