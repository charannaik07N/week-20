'use client';

import React, { use, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockInvoices } from '@/dev/mock/invoices';
import { formatCurrency } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import {
  CreditCard,
  Lock,
  Building2,
  ShieldCheck,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  DollarSign
} from 'lucide-react';

export default function CheckoutPage({ params }) {
  const router = useRouter();
  const { toast } = useToast();
  const resolvedParams = params && typeof params.then === 'function' ? use(params) : (params || {});
  const invoiceId = resolvedParams.id;

  const invoice = mockInvoices.find((i) => i.id === invoiceId) || mockInvoices[0];

  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  // Card Form state
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [expiry, setExpiry] = useState('12/28');
  const [cvc, setCvc] = useState('888');
  const [nameOnCard, setNameOnCard] = useState('Acme Enterprise Accounts');

  const handleStripePay = async (e) => {
    e.preventDefault();

    // Prevent double submits
    if (loading) return;
    setLoading(true);
    setProgress(25);

    // Progress simulation
    setTimeout(() => setProgress(60), 500);
    setTimeout(() => setProgress(90), 1000);

    setTimeout(async () => {
      try {
        // Trigger Stripe Webhook processor to update status to Paid
        await fetch('/api/webhooks/stripe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'checkout.session.completed',
            invoiceId: invoice.id,
            amount_total: invoice.total_amount * 100,
            payment_intent: `pi_stripe_${Date.now()}`,
          }),
        });

        toast({
          title: 'Payment Successful',
          description: `Stripe transaction verified for ${invoice.id}`,
          type: 'success',
        });

        router.push(`/payment/success?invoice_id=${invoice.id}&txn_id=txn_${Date.now()}`);
      } catch (err) {
        setLoading(false);
        toast({
          title: 'Payment Failed',
          description: err.message,
          type: 'danger',
        });
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090d16] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-xl space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" onClick={() => router.back()}>
            <ArrowLeft className="mr-1.5 h-4 w-4" />
            Back to Portal
          </Button>
          <div className="flex items-center space-x-1 text-xs text-slate-500">
            <Lock className="h-3.5 w-3.5 text-emerald-600" />
            <span>256-Bit Encrypted Stripe Payment</span>
          </div>
        </div>

        {/* Payment Card */}
        <Card className="p-6 sm:p-8 shadow-enterprise-md space-y-6">
          {/* Top Invoice Summary */}
          <div className="flex items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-800">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">B2B Invoice Payment</span>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50 font-heading">{invoice.company_name}</h2>
              <p className="text-xs text-slate-500 font-mono mt-0.5">Invoice #{invoice.id}</p>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-500">Total Due</span>
              <div className="text-2xl font-bold font-mono text-blue-600 dark:text-blue-400">
                {formatCurrency(invoice.total_amount)}
              </div>
            </div>
          </div>

          {/* Stripe Card Form */}
          <form onSubmit={handleStripePay} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Cardholder Name
              </label>
              <Input
                required
                value={nameOnCard}
                onChange={(e) => setNameOnCard(e.target.value)}
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Card Number
              </label>
              <div className="relative">
                <Input
                  required
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  disabled={loading}
                  className="pr-10 font-mono text-xs"
                />
                <CreditCard className="absolute right-3 top-2.5 h-4 w-4 text-slate-400" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Expiry Date
                </label>
                <Input
                  required
                  placeholder="MM/YY"
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  disabled={loading}
                  className="font-mono text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  CVC / CVV
                </label>
                <Input
                  type="password"
                  required
                  maxLength={4}
                  value={cvc}
                  onChange={(e) => setCvc(e.target.value)}
                  disabled={loading}
                  className="font-mono text-xs"
                />
              </div>
            </div>

            {/* Progress Indicator */}
            {loading && (
              <div className="space-y-1.5 pt-2 animate-in fade-in duration-150">
                <div className="flex justify-between text-[11px] font-medium text-blue-600">
                  <span>Processing Stripe Payment Intent...</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Pay Button */}
            <Button
              type="submit"
              size="lg"
              loading={loading}
              className="w-full text-base font-bold shadow-enterprise mt-2"
            >
              {loading ? 'Verifying & Charging Card...' : `Pay ${formatCurrency(invoice.total_amount)} Now`}
            </Button>
          </form>

          {/* Security Footer */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-center space-x-2 text-[11px] text-slate-400">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            <span>Powered by Stripe Payments &bull; Zero credit card data stored locally</span>
          </div>
        </Card>
      </div>
    </div>
  );
}
