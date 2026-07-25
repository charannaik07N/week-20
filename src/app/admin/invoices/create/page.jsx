'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Modal } from '@/components/ui/modal';
import { mockClients } from '@/dev/mock/clients';
import { formatCurrency } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import {
  FileText,
  Plus,
  Trash2,
  Save,
  CheckCircle,
  Eye,
  ArrowLeft,
  Building2,
  Calendar,
  DollarSign
} from 'lucide-react';

export default function CreateInvoicePage() {
  const router = useRouter();
  const { toast } = useToast();

  const [selectedClientId, setSelectedClientId] = useState(mockClients[0].id);
  const [issueDate, setIssueDate] = useState('2026-07-25');
  const [dueDate, setDueDate] = useState('2026-08-25');
  const [notes, setNotes] = useState('Payment due within 30 days. Transfer via Stripe or ACH Wire to Chase Operating Account.');

  const [items, setItems] = useState([
    { id: '1', description: 'Enterprise IT Architecture & Cloud Advisory', quantity: 1, unit_price: 12500 },
    { id: '2', description: 'Zero Trust Security Audit & Policy Configuration', quantity: 1, unit_price: 4500 }
  ]);

  const [taxRate, setTaxRate] = useState(8.875); // NY Tax
  const [discountAmount, setDiscountAmount] = useState(0);
  const [autosaved, setAutosaved] = useState(true);
  const [loading, setLoading] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const selectedClient = mockClients.find((c) => c.id === selectedClientId) || mockClients[0];

  // Calculations
  const subtotal = items.reduce((acc, item) => acc + (item.quantity * item.unit_price || 0), 0);
  const taxAmount = (subtotal * (taxRate / 100));
  const grandTotal = Math.max(0, subtotal + taxAmount - discountAmount);

  useEffect(() => {
    setAutosaved(false);
    const timer = setTimeout(() => {
      setAutosaved(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, [selectedClientId, items, taxRate, discountAmount, notes]);

  const handleAddItem = () => {
    setItems([
      ...items,
      { id: Date.now().toString(), description: 'New Consulting Line Item', quantity: 1, unit_price: 1000 }
    ]);
  };

  const handleRemoveItem = (id) => {
    if (items.length > 1) {
      setItems(items.filter((item) => item.id !== id));
    }
  };

  const handleItemChange = (id, field, value) => {
    setItems(
      items.map((item) => {
        if (item.id === id) {
          return { ...item, [field]: field === 'description' ? value : Number(value) };
        }
        return item;
      })
    );
  };

  const handleGenerateInvoice = async () => {
    setLoading(true);
    const newInvoice = {
      id: `INV-2026-00${Math.floor(Math.random() * 900) + 100}`,
      client_id: selectedClient.id,
      company_name: selectedClient.company_name,
      contact_name: selectedClient.contact_name,
      contact_email: selectedClient.email,
      issue_date: issueDate,
      due_date: dueDate,
      status: 'pending',
      subtotal,
      tax_amount: taxAmount,
      discount_amount: discountAmount,
      total_amount: grandTotal,
      notes,
      items: items.map((i) => ({ ...i, amount: i.quantity * i.unit_price })),
    };

    try {
      await fetch('/api/invoices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newInvoice),
      });

      setLoading(false);
      toast({
        title: 'Invoice Generated',
        description: `Invoice ${newInvoice.id} created and delivered to ${selectedClient.email}`,
        type: 'success',
      });
      router.push('/admin/invoices');
    } catch (err) {
      setLoading(false);
      toast({
        title: 'Creation Failed',
        description: err.message,
        type: 'danger',
      });
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="icon" onClick={() => router.back()}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 font-heading">
                  Create Enterprise Invoice
                </h1>
                {autosaved && (
                  <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded-full flex items-center">
                    <CheckCircle className="h-3 w-3 mr-1 text-emerald-500" />
                    Autosaved Draft
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Generate professional invoice for Nexus Corporate Services client
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm" onClick={() => setIsPreviewOpen(true)}>
              <Eye className="mr-1.5 h-4 w-4" />
              Preview PDF
            </Button>
            <Button size="sm" loading={loading} onClick={handleGenerateInvoice}>
              <Save className="mr-1.5 h-4 w-4" />
              Issue & Send Invoice
            </Button>
          </div>
        </div>

        {/* Invoice Creator Form Card */}
        <Card className="p-6 space-y-6">
          {/* Top Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 border-b border-slate-100 dark:border-slate-800">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Select Client Company *
              </label>
              <select
                value={selectedClientId}
                onChange={(e) => setSelectedClientId(e.target.value)}
                className="w-full h-10 rounded-[10px] border border-slate-200 bg-white px-3 text-xs text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500"
              >
                {mockClients.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.company_name} ({c.contact_name})
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-500 mt-1">Tax ID: {selectedClient.tax_id}</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Issue Date *
              </label>
              <Input
                type="date"
                value={issueDate}
                onChange={(e) => setIssueDate(e.target.value)}
                className="text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Payment Due Date *
              </label>
              <Input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="text-xs"
              />
            </div>
          </div>

          {/* Line Items Table Editor */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Consulting Services & Line Items</h3>
              <Button variant="outline" size="sm" onClick={handleAddItem}>
                <Plus className="mr-1 h-3.5 w-3.5" />
                Add Item
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                  <tr>
                    <th className="py-2.5 px-3">Description</th>
                    <th className="py-2.5 px-3 w-24 text-center">Qty</th>
                    <th className="py-2.5 px-3 w-36 text-right">Unit Price ($)</th>
                    <th className="py-2.5 px-3 w-36 text-right">Total ($)</th>
                    <th className="py-2.5 px-3 w-12"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                  {items.map((item) => (
                    <tr key={item.id}>
                      <td className="py-2.5 px-3">
                        <Input
                          value={item.description}
                          onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                          placeholder="Service description..."
                          className="text-xs"
                        />
                      </td>
                      <td className="py-2.5 px-3">
                        <Input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => handleItemChange(item.id, 'quantity', e.target.value)}
                          className="text-xs text-center"
                        />
                      </td>
                      <td className="py-2.5 px-3">
                        <Input
                          type="number"
                          step="0.01"
                          value={item.unit_price}
                          onChange={(e) => handleItemChange(item.id, 'unit_price', e.target.value)}
                          className="text-xs text-right"
                        />
                      </td>
                      <td className="py-2.5 px-3 text-right font-semibold text-slate-900 dark:text-slate-100">
                        {formatCurrency(item.quantity * item.unit_price)}
                      </td>
                      <td className="py-2.5 px-3 text-center">
                        <button
                          type="button"
                          onClick={() => handleRemoveItem(item.id)}
                          className="text-slate-400 hover:text-red-600 transition-colors p-1"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bottom Calculation & Notes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100 dark:border-slate-800">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Payment Terms & Customer Notes
              </label>
              <textarea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full rounded-[10px] border border-slate-200 bg-white p-3 text-xs text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-3 bg-slate-50 dark:bg-slate-800/40 p-4 rounded-[12px] border border-slate-200 dark:border-slate-800">
              <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
                <span>Subtotal:</span>
                <span className="font-semibold text-slate-900 dark:text-slate-100">{formatCurrency(subtotal)}</span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-600 dark:text-slate-400">Tax Rate (%):</span>
                <div className="w-24">
                  <Input
                    type="number"
                    step="0.1"
                    value={taxRate}
                    onChange={(e) => setTaxRate(Number(e.target.value))}
                    className="text-xs text-right h-8"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-600 dark:text-slate-400">Discount ($):</span>
                <div className="w-24">
                  <Input
                    type="number"
                    step="1"
                    value={discountAmount}
                    onChange={(e) => setDiscountAmount(Number(e.target.value))}
                    className="text-xs text-right h-8"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center text-sm font-bold text-slate-900 dark:text-slate-50">
                <span>Grand Total:</span>
                <span className="text-lg text-blue-600 dark:text-blue-400">{formatCurrency(grandTotal)}</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* PDF Live Preview Modal */}
      <Modal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        title={`Live PDF Preview (${selectedClient.company_name})`}
        maxWidth="max-w-2xl"
      >
        <div className="border border-slate-200 dark:border-slate-800 rounded-[12px] p-6 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 space-y-4 shadow-inner">
          <div className="flex justify-between border-b pb-4">
            <div>
              <h2 className="font-bold text-lg text-blue-600 font-heading">NEXUS CORPORATE SERVICES</h2>
              <p className="text-xs text-slate-500">350 Fifth Ave, Floor 42, New York, NY 10118</p>
            </div>
            <div className="text-right">
              <span className="font-bold text-xl text-slate-800 dark:text-slate-200">INVOICE</span>
              <p className="text-xs text-slate-500 font-mono">INV-2026-DRAFT</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <p className="font-semibold text-slate-500">Billed To:</p>
              <p className="font-bold text-sm">{selectedClient.company_name}</p>
              <p>{selectedClient.contact_name}</p>
              <p>{selectedClient.email}</p>
            </div>
            <div className="text-right">
              <p><span className="font-semibold">Issue Date:</span> {issueDate}</p>
              <p><span className="font-semibold">Due Date:</span> {dueDate}</p>
              <p><span className="font-semibold">Status:</span> PENDING</p>
            </div>
          </div>

          <table className="w-full text-xs text-left border-t border-b py-2">
            <thead>
              <tr className="text-slate-500 border-b">
                <th className="py-2">Description</th>
                <th className="py-2 text-center">Qty</th>
                <th className="py-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {items.map((i) => (
                <tr key={i.id} className="border-b border-slate-100">
                  <td className="py-2">{i.description}</td>
                  <td className="py-2 text-center">{i.quantity}</td>
                  <td className="py-2 text-right font-semibold">{formatCurrency(i.quantity * i.unit_price)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex justify-end text-xs space-y-1 flex-col items-end">
            <p>Subtotal: {formatCurrency(subtotal)}</p>
            <p>Tax ({taxRate}%): {formatCurrency(taxAmount)}</p>
            <p className="text-base font-bold text-blue-600">Grand Total: {formatCurrency(grandTotal)}</p>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
