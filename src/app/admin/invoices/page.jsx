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
import {
  FileText,
  Search,
  Plus,
  Download,
  Filter,
  Eye,
  CreditCard,
  CheckCircle,
  Clock,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  ExternalLink
} from 'lucide-react';

export default function InvoicesPage() {
  const { toast } = useToast();
  const [invoices, setInvoices] = useState(mockInvoices);
  const [activeFilter, setActiveFilter] = useState('all');
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 250);
  const [downloadingId, setDownloadingId] = useState(null);

  const filteredInvoices = invoices.filter((inv) => {
    const matchesFilter = activeFilter === 'all' || inv.status.toLowerCase() === activeFilter.toLowerCase();
    const q = debouncedSearch.toLowerCase();
    const matchesSearch =
      inv.id.toLowerCase().includes(q) ||
      inv.company_name.toLowerCase().includes(q) ||
      inv.contact_name.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  const handleDownloadPDF = async (id) => {
    setDownloadingId(id);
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
        title: 'PDF Download Complete',
        description: `Invoice ${id} streamed to browser.`,
        type: 'success',
      });
    } catch (err) {
      toast({
        title: 'Download Error',
        description: 'Failed to generate PDF invoice.',
        type: 'danger',
      });
    } finally {
      setDownloadingId(null);
    }
  };

  const handleExportCSV = () => {
    const headers = ['Invoice ID', 'Company', 'Contact', 'Issue Date', 'Due Date', 'Amount', 'Status'];
    const rows = filteredInvoices.map((inv) => [
      inv.id,
      `"${inv.company_name}"`,
      `"${inv.contact_name}"`,
      inv.issue_date,
      inv.due_date,
      inv.total_amount,
      inv.status,
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Nexus_Invoices_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 font-heading">
              Invoice Directory
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Global Financial Records, Payment Tracking & PDF Downloads
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm" onClick={handleExportCSV}>
              <Download className="mr-1.5 h-4 w-4" />
              Export CSV
            </Button>
            <Link href="/admin/invoices/create">
              <Button size="sm">
                <Plus className="mr-1.5 h-4 w-4" />
                Create New Invoice
              </Button>
            </Link>
          </div>
        </div>

        {/* Filters & Search */}
        <Card className="p-4 space-y-4 sm:space-y-0 sm:flex sm:items-center sm:justify-between">
          {/* Status Filter Chips */}
          <div className="flex items-center space-x-1 overflow-x-auto pb-2 sm:pb-0">
            {['all', 'pending', 'paid', 'overdue', 'draft'].map((status) => (
              <button
                key={status}
                onClick={() => setActiveFilter(status)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-[8px] uppercase tracking-wider transition-colors ${
                  activeFilter === status
                    ? 'bg-blue-600 text-white shadow-xs dark:bg-blue-600'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <Input
              type="text"
              placeholder="Search invoice #, company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 text-xs"
            />
          </div>
        </Card>

        {/* Invoices Data Table */}
        <Card className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider sticky top-0">
                <tr>
                  <th className="py-3.5 px-4">Invoice #</th>
                  <th className="py-3.5 px-4">B2B Client</th>
                  <th className="py-3.5 px-4">Issue Date</th>
                  <th className="py-3.5 px-4">Due Date</th>
                  <th className="py-3.5 px-4">Total Amount</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {filteredInvoices.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-slate-500">
                      <FileText className="h-10 w-10 text-slate-300 dark:text-slate-700 mx-auto mb-2" />
                      <p className="font-semibold text-sm">No Invoices Found</p>
                      <p className="text-xs">No invoices matched your filter or search criteria.</p>
                    </td>
                  </tr>
                ) : (
                  filteredInvoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="py-3.5 px-4 font-mono font-semibold text-blue-600 dark:text-blue-400">
                        {inv.id}
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-slate-900 dark:text-slate-100 text-sm">{inv.company_name}</p>
                        <p className="text-slate-500 text-[11px]">{inv.contact_name}</p>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400">{formatDate(inv.issue_date)}</td>
                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400">{formatDate(inv.due_date)}</td>
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-slate-100 text-sm">
                        {formatCurrency(inv.total_amount)}
                      </td>
                      <td className="py-3.5 px-4">
                        <Badge status={inv.status} />
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <Link href={`/client/invoices/${inv.id}`}>
                            <Button variant="ghost" size="sm" title="View Details">
                              <Eye className="h-4 w-4 mr-1 text-slate-500" />
                              View
                            </Button>
                          </Link>
                          <Button
                            variant="outline"
                            size="sm"
                            loading={downloadingId === inv.id}
                            onClick={() => handleDownloadPDF(inv.id)}
                          >
                            <Download className="h-3.5 w-3.5 mr-1" />
                            PDF
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
