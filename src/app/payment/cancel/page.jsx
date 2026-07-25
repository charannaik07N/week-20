'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertCircle, RefreshCw, ArrowLeft, Headphones } from 'lucide-react';

export default function PaymentCancelPage() {
  const searchParams = useSearchParams();
  const invoiceId = searchParams.get('invoice_id') || 'INV-2026-001';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090d16] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md text-center space-y-6">
        <Card className="p-8 shadow-enterprise-md space-y-6">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-600">
            <AlertCircle className="h-8 w-8" />
          </div>

          <div className="space-y-2">
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 font-heading">
              Payment Cancelled or Not Completed
            </h1>
            <p className="text-xs text-slate-500">
              The Stripe Checkout session for invoice <strong>{invoiceId}</strong> was not completed. No charges were made to your account.
            </p>
          </div>

          <div className="flex flex-col space-y-2.5 pt-2">
            <Link href={`/payment/checkout/${invoiceId}`}>
              <Button className="w-full">
                <RefreshCw className="mr-1.5 h-4 w-4" />
                Retry Payment Now
              </Button>
            </Link>
            <Link href="/client/dashboard">
              <Button variant="outline" className="w-full">
                <ArrowLeft className="mr-1.5 h-4 w-4" />
                Return to Client Dashboard
              </Button>
            </Link>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 flex items-center justify-center space-x-1.5">
            <Headphones className="h-3.5 w-3.5" />
            <span>Need assistance? Contact finance@nexus-corp.com</span>
          </div>
        </Card>
      </div>
    </div>
  );
}
