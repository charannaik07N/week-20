import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { mockInvoices } from '@/dev/mock/invoices';

export async function POST(request) {
  try {
    const { invoiceId } = await request.json();
    const invoice = mockInvoices.find((inv) => inv.id === invoiceId) || mockInvoices[0];

    // Build Stripe Checkout Session
    if (process.env.STRIPE_SECRET_KEY && !process.env.STRIPE_SECRET_KEY.includes('mock')) {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: `Invoice ${invoice.id} - Nexus Corporate Services`,
                description: invoice.company_name,
              },
              unit_amount: Math.round(invoice.total_amount * 100),
            },
            quantity: 1,
          },
        ],
        mode: 'payment',
        success_url: `${request.headers.get('origin')}/payment/success?invoice_id=${invoice.id}&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${request.headers.get('origin')}/payment/cancel?invoice_id=${invoice.id}`,
        metadata: {
          invoiceId: invoice.id,
          clientId: invoice.client_id,
        },
      });

      return NextResponse.json({ success: true, url: session.url, sessionId: session.id });
    }

    // Direct Simulated Checkout Link if live Stripe key is omitted
    const simulatedUrl = `/payment/checkout/${invoice.id}`;
    return NextResponse.json({ success: true, url: simulatedUrl, sessionId: `cs_simulated_${Date.now()}` });
  } catch (error) {
    console.error('Stripe Checkout Error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
