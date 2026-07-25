'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useUIStore } from '@/store/use-ui-store';
import { useToast } from '@/hooks/use-toast';
import { Settings as SettingsIcon, Globe, Shield, Key, Save } from 'lucide-react';

export default function SettingsPage() {
  const { theme, setTheme } = useUIStore();
  const { toast } = useToast();

  const [currency, setCurrency] = useState('USD ($)');
  const [timezone, setTimezone] = useState('America/New_York (EST)');
  const [language, setLanguage] = useState('English (US)');

  const handleSave = (e) => {
    e.preventDefault();
    toast({
      title: 'Settings Saved',
      description: 'Platform preferences have been updated.',
      type: 'success',
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-4xl mx-auto">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 font-heading">
            System & Localization Settings
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Configure display, currency, timezone, and API access keys
          </p>
        </div>

        <Card className="p-6 space-y-6">
          <form onSubmit={handleSave} className="space-y-6">
            <div>
              <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-3">
                Interface Appearance
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setTheme('light')}
                  className={`p-4 rounded-[12px] border text-left transition-all ${
                    theme === 'light'
                      ? 'border-blue-600 bg-blue-50/50 text-blue-900 font-semibold'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <p className="text-sm">Light Mode</p>
                  <p className="text-xs text-slate-500 mt-1">Clean slate gray background (#F8FAFC)</p>
                </button>
                <button
                  type="button"
                  onClick={() => setTheme('dark')}
                  className={`p-4 rounded-[12px] border text-left transition-all ${
                    theme === 'dark'
                      ? 'border-blue-500 bg-slate-800 text-slate-100 font-semibold'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <p className="text-sm">Dark Mode</p>
                  <p className="text-xs text-slate-500 mt-1">Sleek dark canvas (#090D16)</p>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Default Currency
                </label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full h-10 rounded-[10px] border border-slate-200 bg-white px-3 text-xs dark:border-slate-800 dark:bg-slate-900"
                >
                  <option>USD ($)</option>
                  <option>EUR (€)</option>
                  <option>GBP (£)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Timezone
                </label>
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full h-10 rounded-[10px] border border-slate-200 bg-white px-3 text-xs dark:border-slate-800 dark:bg-slate-900"
                >
                  <option>America/New_York (EST)</option>
                  <option>America/Chicago (CST)</option>
                  <option>America/Los_Angeles (PST)</option>
                  <option>Europe/London (GMT)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Display Language
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full h-10 rounded-[10px] border border-slate-200 bg-white px-3 text-xs dark:border-slate-800 dark:bg-slate-900"
                >
                  <option>English (US)</option>
                  <option>Spanish (ES)</option>
                  <option>French (FR)</option>
                </select>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-2">
                API Keys & Developer Tokens
              </h3>
              <p className="text-xs text-slate-500 mb-3">Secret API tokens for automated webhook integrations.</p>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-[10px] font-mono text-xs flex items-center justify-between">
                <span className="text-slate-500">vpk_live_984021948301928340192</span>
                <Button variant="outline" size="sm" type="button">Copy Token</Button>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <Button type="submit">
                <Save className="mr-1.5 h-4 w-4" />
                Save Preferences
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </DashboardLayout>
  );
}
