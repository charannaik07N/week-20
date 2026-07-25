'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { mockInvoices } from '@/dev/mock/invoices';
import { formatCurrency, formatDate } from '@/lib/utils';
import { useDebounce } from '@/hooks/use-debounce';
import { useToast } from '@/hooks/use-toast';
import { FileText, Search, Download, CreditCard, Eye } from 'lucide-react';

export default function ClientInvoicesPage() {
  const { toast } = useToast();
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 250);

  const acmeInvoices = mockInvoices.filter(
    (i) =>
      (i.client_id === 'cli_101' || i.company_name.includes('Acme')) &&
      (i.id.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        i.notes.toLowerCase().includes(debouncedSearch.toLowerCase()))
  );

  const handleDownloadPDF = async (id) => {
    try {
      const response = await fetch(`/api/download?type=invoice&id=${id}`);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Invoice-${id}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      toast({
        title: 'Invoice Downloaded',
        description: `Downloaded PDF for invoice ${id}`,
        type: 'success',
      });
    } catch {
      toast({ title: 'Download Error', type: 'danger' });
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 font-heading">
              My Invoices & Statements
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Acme Enterprise Solutions Official Financial Billing Records
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <Input
              type="text"
              placeholder="Search my invoices..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 text-xs"
            />
          </div>
        </div>

        <Card className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 font-semibold text-slate-600 dark:text-slate-400 uppercase">
                <tr>
                  <th className="py-3.5 px-4">Invoice #</th>
                  <th className="py-3.5 px-4">Issue Date</th>
                  <th className="py-3.5 px-4">Due Date</th>
                  <th className="py-3.5 px-4">Amount</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {acmeInvoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-3.5 px-4 font-mono font-semibold text-blue-600 dark:text-blue-400">{inv.id}</td>
                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400">{formatDate(inv.issue_date)}</td>
                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400">{formatDate(inv.due_date)}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-slate-100">{formatCurrency(inv.total_amount)}</td>
                    <td className="py-3.5 px-4"><Badge status={inv.status} /></td>
                    <td className="py-3.5 px-4 text-right space-x-2">
                      <Link href={`/client/invoices/${inv.id}`}>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-3.5 w-3.5 mr-1" />
                          View
                        </Button>
                      </Link>
                      <Button variant="outline" size="sm" onClick={() => handleDownloadPDF(inv.id)}>
                        <Download className="h-3.5 w-3.5 mr-1" />
                        PDF
                      </Button>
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
