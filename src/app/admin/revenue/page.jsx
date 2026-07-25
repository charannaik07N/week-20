'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockDashboardData } from '@/dev/mock/dashboard';
import { formatCurrency } from '@/lib/utils';
import { Download, TrendingUp, DollarSign, CreditCard, BarChart2 } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

export default function RevenuePage() {
  const { revenueTrend } = mockDashboardData;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 font-heading">
              Revenue Analytics & Financial Reports
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Nexus Corporate Services Executive Billing & Cashflow Performance
            </p>
          </div>
          <Button variant="outline" size="sm">
            <Download className="mr-1.5 h-4 w-4" />
            Export Financial Report (PDF)
          </Button>
        </div>

        {/* Chart */}
        <Card>
          <CardHeader>
            <CardTitle>B2B Revenue vs Outstanding Receivables</CardTitle>
            <CardDescription>Monthly breakdown for FY 2026</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueTrend} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
                  <YAxis tickLine={false} axisLine={false} tickFormatter={(v) => `$${v/1000}k`} tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(val) => `$${val.toLocaleString()}`} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#fff', borderRadius: '10px' }} />
                  <Legend />
                  <Bar dataKey="revenue" name="Collected Revenue" fill="#2563eb" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="outstanding" name="Outstanding Balance" fill="#f59e0b" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
