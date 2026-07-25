import { generateInvoicePDF } from '../src/lib/pdf.js';
import { mockInvoices } from '../src/dev/mock/invoices.js';

async function testPDF() {
  try {
    const buffer = await generateInvoicePDF(mockInvoices[0], 'invoice');
    console.log('PDF Generated Successfully! Buffer size:', buffer.length, 'bytes');
  } catch (err) {
    console.error('PDF Generation Error:', err);
  }
}

testPDF();
