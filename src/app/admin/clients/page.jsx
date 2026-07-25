'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Modal } from '@/components/ui/modal';
import { mockClients } from '@/dev/mock/clients';
import { formatCurrency } from '@/lib/utils';
import { useDebounce } from '@/hooks/use-debounce';
import { useToast } from '@/hooks/use-toast';
import {
  Users,
  Search,
  Plus,
  Download,
  Mail,
  Phone,
  Building2,
  MoreVertical,
  Edit,
  Trash2
} from 'lucide-react';

export default function ClientsPage() {
  const { toast } = useToast();
  const [clients, setClients] = useState(mockClients);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 250);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    company_name: '',
    contact_name: '',
    email: '',
    phone: '',
    address: '',
    tax_id: '',
  });

  const filteredClients = clients.filter((c) => {
    const q = debouncedSearch.toLowerCase();
    return (
      c.company_name.toLowerCase().includes(q) ||
      c.contact_name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q)
    );
  });

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const newClient = {
      id: `cli_${Date.now()}`,
      user_id: `usr_${Date.now()}`,
      company_name: formData.company_name,
      contact_name: formData.contact_name,
      email: formData.email,
      phone: formData.phone || '+1 (555) 000-0000',
      address: formData.address || 'New York, NY',
      tax_id: formData.tax_id || 'US-000000000',
      outstanding_balance: 0.0,
      total_paid: 0.0,
      status: 'active',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      created_at: new Date().toISOString(),
    };

    setClients([newClient, ...clients]);
    setIsAddModalOpen(false);
    setFormData({ company_name: '', contact_name: '', email: '', phone: '', address: '', tax_id: '' });
    toast({
      title: 'Client Added',
      description: `${newClient.company_name} was registered successfully.`,
      type: 'success',
    });
  };

  const handleExportCSV = () => {
    const headers = ['Company', 'Contact', 'Email', 'Phone', 'Outstanding', 'Total Paid', 'Status'];
    const rows = filteredClients.map((c) => [
      `"${c.company_name}"`,
      `"${c.contact_name}"`,
      `"${c.email}"`,
      `"${c.phone}"`,
      c.outstanding_balance,
      c.total_paid,
      c.status,
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Nexus_Clients_${new Date().toISOString().split('T')[0]}.csv`);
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
              Client Directory
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Manage Fortune 500 & B2B Consulting Client Accounts
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm" onClick={handleExportCSV}>
              <Download className="mr-1.5 h-4 w-4" />
              Export CSV
            </Button>
            <Button size="sm" onClick={() => setIsAddModalOpen(true)}>
              <Plus className="mr-1.5 h-4 w-4" />
              Add Corporate Client
            </Button>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <Card className="p-4">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <Input
              type="text"
              placeholder="Search by company name, contact, or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 text-xs"
            />
          </div>
        </Card>

        {/* Clients Table */}
        <Card className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                <tr>
                  <th className="py-3.5 px-4">Company</th>
                  <th className="py-3.5 px-4">Primary Contact</th>
                  <th className="py-3.5 px-4">Tax ID / Address</th>
                  <th className="py-3.5 px-4">Outstanding</th>
                  <th className="py-3.5 px-4">Total Paid</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {filteredClients.map((client) => (
                  <tr key={client.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={client.avatar}
                          alt={client.company_name}
                          className="h-9 w-9 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                        />
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-slate-100 text-sm">{client.company_name}</p>
                          <p className="text-slate-500 text-[11px] font-mono">{client.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-slate-800 dark:text-slate-200">{client.contact_name}</p>
                      <p className="text-slate-500 text-[11px] flex items-center mt-0.5">
                        <Mail className="h-3 w-3 mr-1" />
                        {client.email}
                      </p>
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-mono text-slate-700 dark:text-slate-300">{client.tax_id}</p>
                      <p className="text-slate-500 text-[11px] truncate max-w-xs">{client.address}</p>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-900 dark:text-slate-100">
                      {formatCurrency(client.outstanding_balance)}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-emerald-600 dark:text-emerald-400">
                      {formatCurrency(client.total_paid)}
                    </td>
                    <td className="py-3.5 px-4">
                      <Badge status={client.status} />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Button variant="ghost" size="icon" title="Edit Client">
                          <Edit className="h-4 w-4 text-slate-400 hover:text-slate-600" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Add Client Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Register New B2B Client"
        description="Add corporate details for automated invoice delivery and billing."
      >
        <form onSubmit={handleAddSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Company Name *
            </label>
            <Input
              required
              placeholder="e.g. Acme Enterprise Corp"
              value={formData.company_name}
              onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Contact Person *
              </label>
              <Input
                required
                placeholder="Full Name"
                value={formData.contact_name}
                onChange={(e) => setFormData({ ...formData, contact_name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Email Address *
              </label>
              <Input
                type="email"
                required
                placeholder="contact@company.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Phone Number
              </label>
              <Input
                placeholder="+1 (212) 555-0100"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Tax ID / EIN
              </label>
              <Input
                placeholder="US-984021948"
                value={formData.tax_id}
                onChange={(e) => setFormData({ ...formData, tax_id: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Billing Address
            </label>
            <Input
              placeholder="350 5th Ave, Floor 42, New York, NY 10118"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            />
          </div>

          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <Button type="button" variant="outline" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Register Client
            </Button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
