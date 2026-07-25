import { NextResponse } from 'next/server';
import { mockInvoices } from '@/dev/mock/invoices';
import { generateInvoicePDF } from '@/lib/pdf';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type') || 'invoice';
  const id = searchParams.get('id') || 'INV-2026-001';

  const invoice = mockInvoices.find((inv) => inv.id === id) || mockInvoices[0];

  try {
    const pdfBuffer = await generateInvoicePDF(invoice, type);
    const filename = `${type === 'receipt' ? 'Receipt' : 'Invoice'}-${id}.pdf`;

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    console.error('PDF Stream Download Error:', error);
    return NextResponse.json({ success: false, error: 'Failed to stream PDF' }, { status: 500 });
  }
}
