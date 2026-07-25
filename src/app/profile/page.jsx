'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuthStore } from '@/store/use-auth-store';
import { useToast } from '@/hooks/use-toast';
import { User, Shield, Key, Bell, Save, CheckCircle2 } from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuthStore();
  const { toast } = useToast();

  const [name, setName] = useState(user?.name || 'Sarah Jenkins');
  const [email, setEmail] = useState(user?.email || 'sarah.j@acme-corp.com');
  const [phone, setPhone] = useState('+1 (212) 555-0192');
  const [company, setCompany] = useState(user?.company_name || 'Acme Enterprise Solutions');
  const [twoFactor, setTwoFactor] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: 'Profile Updated',
        description: 'Your profile changes have been saved.',
        type: 'success',
      });
    }, 500);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-4xl mx-auto">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 font-heading">
            Account Profile & Identity
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Manage your personal profile, security credentials, and 2FA settings
          </p>
        </div>

        <Card className="p-6 space-y-6">
          <div className="flex items-center space-x-4 pb-6 border-b border-slate-100 dark:border-slate-800">
            <img
              src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
              alt={name}
              className="h-16 w-16 rounded-full object-cover border-2 border-blue-600"
            />
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 font-heading">{name}</h2>
              <p className="text-xs text-slate-500">{company} &bull; {user?.role?.toUpperCase()}</p>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Full Name
                </label>
                <Input value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Email Address
                </label>
                <Input value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Phone Number
                </label>
                <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Company Name
                </label>
                <Input value={company} onChange={(e) => setCompany(e.target.value)} />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-3">
                Security & Authentication
              </h3>
              <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/40 rounded-[10px]">
                <div>
                  <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">Two-Factor Authentication (2FA)</p>
                  <p className="text-[11px] text-slate-500">Require authenticator app code for sensitive logins</p>
                </div>
                <input
                  type="checkbox"
                  checked={twoFactor}
                  onChange={(e) => setTwoFactor(e.target.checked)}
                  className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <Button type="submit" loading={loading}>
                <Save className="mr-1.5 h-4 w-4" />
                Save Profile Changes
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </DashboardLayout>
  );
}
