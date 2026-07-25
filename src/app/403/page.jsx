'use client';

import React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShieldAlert, ArrowLeft, Lock } from 'lucide-react';

export default function Forbidden403Page() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090d16] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md text-center space-y-6">
        <Card className="p-8 shadow-enterprise-md space-y-6">
          {/* Illustration Icon */}
          <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-950/60 dark:text-red-400">
            <ShieldAlert className="h-10 w-10 animate-pulse" />
            <div className="absolute -bottom-1 -right-1 p-1.5 rounded-full bg-red-600 text-white">
              <Lock className="h-3.5 w-3.5" />
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/80 px-2.5 py-1 rounded-full border border-red-200 dark:border-red-800">
              403 Access Denied
            </span>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 font-heading">
              Permission Required
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto leading-relaxed">
              Your account role does not have authorization to view executive administrator resources or modify system policies.
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/40 p-3 rounded-[10px] text-[11px] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800">
            Protected by Supabase Row Level Security (RLS) & Zero Trust Middleware
          </div>

          <div className="pt-2">
            <Link href="/client/dashboard">
              <Button className="w-full shadow-enterprise">
                <ArrowLeft className="mr-1.5 h-4 w-4" />
                Return to My Dashboard
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
