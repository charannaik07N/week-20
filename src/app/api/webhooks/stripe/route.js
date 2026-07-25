import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { mockInvoices } from '@/dev/mock/invoices';
import { mockPayments } from '@/dev/mock/payments';
import { generateInvoicePDF } from '@/lib/pdf';
import { sendReceiptEmail } from '@/lib/email';
import { mockAuditLogs } from '@/dev/mock/audit-logs';

export async function POST(request) {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature');
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;

  if (webhookSecret && signature) {
    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err) {
      console.error(`Webhook Signature Verification Failed: ${err.message}`);
      return NextResponse.json({ error: 'Webhook signature verification failed' }, { status: 400 });
    }
  } else {
    // Development fallback parsing
    try {
      event = JSON.parse(body);
    } catch {
      event = { type: 'checkout.session.completed', data: { object: JSON.parse(body) } };
    }
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const invoiceId = session.metadata?.invoiceId || session.invoiceId || 'INV-2026-001';

    // 1. Update Invoice Status to Paid
    const inv = mockInvoices.find((i) => i.id === invoiceId);
    if (inv) {
      inv.status = 'paid';
    }

    // 2. Record Payment Entry
    const newPayment = {
      id: `pay_${Date.now()}`,
      invoice_id: invoiceId,
      client_id: inv?.client_id || 'cli_101',
      company_name: inv?.company_name || 'Acme Solutions',
      amount: session.amount_total ? session.amount_total / 100 : inv?.total_amount || 14500,
      payment_method: 'Stripe Checkout',
      stripe_payment_intent_id: session.payment_intent || `pi_${Date.now()}`,
      transaction_id: `txn_${Date.now()}`,
      status: 'succeeded',
      receipt_url: `/api/download?type=receipt&id=${invoiceId}`,
      paid_at: new Date().toISOString(),
    };
    mockPayments.unshift(newPayment);

    // 3. Generate PDF Receipt Buffer
    try {
      const pdfBuffer = await generateInvoicePDF(inv || mockInvoices[0], 'receipt');

      // 4. Send Email Notification
      await sendReceiptEmail({
        toEmail: inv?.contact_email || 'client@nexus-corp.com',
        clientName: inv?.contact_name || 'Client',
        invoiceId,
        amount: newPayment.amount,
        receiptPdfBuffer: pdfBuffer,
      });
    } catch (pdfErr) {
      console.error('PDF Receipt Generation Error in Webhook:', pdfErr);
    }

    // 5. Add Audit Log
    mockAuditLogs.unshift({
      id: `log_${Date.now()}`,
      user: inv?.company_name || 'Stripe Webhook',
      role: 'system',
      action: 'PAYMENT_RECEIVED_WEBHOOK',
      details: `Stripe payment succeeded for ${invoiceId} ($${newPayment.amount})`,
      ip_address: 'Stripe Webhook IP',
      timestamp: new Date().toISOString(),
    });

    console.log(`[STRIPE WEBHOOK SUCCESS] Status updated to PAID for ${invoiceId}`);
  }

  return NextResponse.json({ received: true });
}
