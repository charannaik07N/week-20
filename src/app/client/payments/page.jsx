'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockPayments } from '@/dev/mock/payments';
import { formatCurrency, formatDate } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { CreditCard, Download, CheckCircle2 } from 'lucide-react';

export default function ClientPaymentsPage() {
  const { toast } = useToast();

  const handleDownloadReceipt = async (invoiceId) => {
    try {
      const response = await fetch(`/api/download?type=receipt&id=${invoiceId}`);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Receipt-${invoiceId}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      toast({
        title: 'Receipt Downloaded',
        description: `Official PDF payment receipt streamed to browser.`,
        type: 'success',
      });
    } catch {
      toast({ title: 'Download Error', type: 'danger' });
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 font-heading">
            Payment History & Receipts
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Verified Stripe Transactions, Payment Intent Tokens & Official Tax Receipts
          </p>
        </div>

        <Card className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 font-semibold text-slate-600 dark:text-slate-400 uppercase">
                <tr>
                  <th className="py-3.5 px-4">Transaction ID</th>
                  <th className="py-3.5 px-4">Invoice #</th>
                  <th className="py-3.5 px-4">Payment Date</th>
                  <th className="py-3.5 px-4">Method</th>
                  <th className="py-3.5 px-4">Amount Paid</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {mockPayments.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-3.5 px-4 font-mono font-semibold text-slate-700 dark:text-slate-300">{p.transaction_id}</td>
                    <td className="py-3.5 px-4 font-mono text-blue-600 dark:text-blue-400">{p.invoice_id}</td>
                    <td className="py-3.5 px-4 text-slate-600">{formatDate(p.paid_at)}</td>
                    <td className="py-3.5 px-4 text-slate-600">{p.payment_method}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-slate-100">{formatCurrency(p.amount)}</td>
                    <td className="py-3.5 px-4"><Badge status={p.status} /></td>
                    <td className="py-3.5 px-4 text-right">
                      <Button variant="outline" size="sm" onClick={() => handleDownloadReceipt(p.invoice_id)}>
                        <Download className="h-3.5 w-3.5 mr-1" />
                        Download Receipt
                      </Button>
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
