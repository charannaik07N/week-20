import { NextResponse } from 'next/server';
import { mockInvoices } from '@/dev/mock/invoices';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const search = searchParams.get('search');

  let invoices = [...mockInvoices];

  if (status && status !== 'all') {
    invoices = invoices.filter((inv) => inv.status.toLowerCase() === status.toLowerCase());
  }

  if (search) {
    const q = search.toLowerCase();
    invoices = invoices.filter(
      (inv) =>
        inv.id.toLowerCase().includes(q) ||
        inv.company_name.toLowerCase().includes(q) ||
        inv.contact_name.toLowerCase().includes(q)
    );
  }

  return NextResponse.json({ success: true, data: invoices });
}

export async function POST(request) {
  try {
    const nextSeq = String(mockInvoices.length + 1).padStart(3, '0');
    const newInvoice = {
      id: body.id || `INV-2026-${nextSeq}`,
      ...body,
      status: body.status || 'pending',
      created_at: new Date().toISOString(),
    };

    mockInvoices.unshift(newInvoice);

    return NextResponse.json({ success: true, data: newInvoice }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
