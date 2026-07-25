'use client';

import React, { use, useState } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatCurrency, formatDate } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle2, Download, ArrowRight, Building2, ShieldCheck, Mail } from 'lucide-react';

export default function PaymentSuccessPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();

  const invoiceId = searchParams.get('invoice_id') || 'INV-2026-001';
  const txnId = searchParams.get('txn_id') || 'txn_pending';
  const [downloading, setDownloading] = useState(false);

  const handleDownloadReceipt = async () => {
    setDownloading(true);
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
        description: `Official PDF receipt for ${invoiceId} downloaded.`,
        type: 'success',
      });
    } catch {
      toast({ title: 'Download Error', type: 'danger' });
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090d16] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-lg text-center space-y-6">
        <Card className="p-8 shadow-enterprise-md space-y-6">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 animate-in zoom-in-95 duration-200">
            <CheckCircle2 className="h-10 w-10" />
          </div>

          <div className="space-y-2">
            <Badge status="succeeded" className="text-xs px-3 py-1">PAID IN FULL</Badge>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 font-heading">
              Payment Confirmed & Verified
            </h1>
            <p className="text-xs text-slate-500">
              Thank you! Your payment for invoice <strong>{invoiceId}</strong> has been processed via Stripe.
            </p>
          </div>

          {/* Transaction Metadata Card */}
          <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-[12px] border border-slate-200 dark:border-slate-800 text-xs text-left space-y-2 font-mono">
            <div className="flex justify-between">
              <span className="text-slate-500">Invoice ID:</span>
              <span className="font-bold text-slate-900 dark:text-slate-100">{invoiceId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Transaction Ref:</span>
              <span className="text-slate-700 dark:text-slate-300">{txnId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Payment Status:</span>
              <span className="text-emerald-600 font-bold">SUCCEEDED</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Date:</span>
              <span className="text-slate-700 dark:text-slate-300" suppressHydrationWarning>
                {formatDate(new Date())}
              </span>
            </div>
          </div>

          <div className="p-3 bg-blue-50 dark:bg-blue-950/40 rounded-[10px] text-xs text-blue-700 dark:text-blue-300 flex items-center space-x-2">
            <Mail className="h-4 w-4 shrink-0" />
            <span>An official PDF receipt has also been emailed to your accounts payable address.</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Button variant="outline" loading={downloading} onClick={handleDownloadReceipt} className="w-full sm:w-auto">
              <Download className="mr-1.5 h-4 w-4" />
              Download PDF Receipt
            </Button>
            <Link href="/client/dashboard" className="w-full sm:w-auto">
              <Button className="w-full">
                Continue to Portal
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
