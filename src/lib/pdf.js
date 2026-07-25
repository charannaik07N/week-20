import PDFDocument from 'pdfkit';

export function generateInvoicePDF(invoiceData, type = 'invoice') {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ margin: 50, size: 'A4' });
      const buffers = [];

      doc.on('data', (chunk) => buffers.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(buffers)));

      // Header: Nexus Corporate Services Logo & Letterhead
      doc
        .fillColor('#0f172a')
        .fontSize(22)
        .font('Helvetica-Bold')
        .text('NEXUS CORPORATE SERVICES', 50, 45);

      doc
        .fillColor('#64748b')
        .fontSize(9)
        .font('Helvetica')
        .text('350 Fifth Avenue, 42nd Floor | New York, NY 10118', 50, 72)
        .text('finance@nexus-corp.com | +1 (212) 555-0100', 50, 85);

      // Title & Badge
      const title = type === 'receipt' ? 'OFFICIAL PAYMENT RECEIPT' : 'INVOICE';
      doc
        .fillColor('#2563eb')
        .fontSize(18)
        .font('Helvetica-Bold')
        .text(title, 400, 45, { align: 'right' });

      doc
        .fillColor('#0f172a')
        .fontSize(10)
        .font('Helvetica-Bold')
        .text(`# ${invoiceData.id}`, 400, 70, { align: 'right' });

      // Horizontal Rule
      doc
        .strokeColor('#e2e8f0')
        .lineWidth(1)
        .moveTo(50, 110)
        .lineTo(545, 110)
        .stroke();

      // Billed To & Dates
      doc
        .fillColor('#64748b')
        .fontSize(8)
        .font('Helvetica-Bold')
        .text('BILLED TO:', 50, 125)
        .fillColor('#0f172a')
        .fontSize(11)
        .font('Helvetica-Bold')
        .text(invoiceData.company_name || 'Client', 50, 138)
        .fontSize(9)
        .font('Helvetica')
        .text(`Attn: ${invoiceData.contact_name || 'Accounts Payable'}`, 50, 153)
        .text(invoiceData.contact_email || '', 50, 166);

      doc
        .fillColor('#64748b')
        .fontSize(8)
        .font('Helvetica-Bold')
        .text('INVOICE DETAILS:', 380, 125)
        .fillColor('#0f172a')
        .fontSize(9)
        .font('Helvetica')
        .text(`Issue Date: ${invoiceData.issue_date || 'Jul 1, 2026'}`, 380, 138)
        .text(`Due Date: ${invoiceData.due_date || 'Jul 31, 2026'}`, 380, 153)
        .text(`Status: ${(invoiceData.status || 'PENDING').toUpperCase()}`, 380, 168);

      if (type === 'receipt' || invoiceData.status === 'paid') {
        // Stamp
        doc
          .save()
          .rect(380, 185, 90, 24)
          .fillAndStroke('#dcfce7', '#16a34a')
          .fillColor('#15803d')
          .fontSize(10)
          .font('Helvetica-Bold')
          .text('PAID IN FULL', 385, 192, { width: 80, align: 'center' })
          .restore();
      }

      // Line Items Table Header
      let y = 230;
      doc
        .rect(50, y, 495, 22)
        .fill('#f8fafc');

      doc
        .fillColor('#475569')
        .fontSize(8)
        .font('Helvetica-Bold')
        .text('DESCRIPTION', 60, y + 6)
        .text('QTY', 330, y + 6, { width: 40, align: 'center' })
        .text('UNIT PRICE', 380, y + 6, { width: 70, align: 'right' })
        .text('AMOUNT', 460, y + 6, { width: 75, align: 'right' });

      y += 28;

      // Items
      const items = invoiceData.items || [
        { description: 'Professional B2B Consulting Services', quantity: 1, unit_price: invoiceData.subtotal || 1000, amount: invoiceData.subtotal || 1000 }
      ];

      items.forEach((item) => {
        doc
          .fillColor('#0f172a')
          .fontSize(9)
          .font('Helvetica')
          .text(item.description, 60, y, { width: 260 })
          .text(String(item.quantity || 1), 330, y, { width: 40, align: 'center' })
          .text(`$${(item.unit_price || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}`, 380, y, { width: 70, align: 'right' })
          .text(`$${(item.amount || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}`, 460, y, { width: 75, align: 'right' });

        y += 24;
      });

      // Summary Table
      y += 10;
      doc
        .strokeColor('#e2e8f0')
        .lineWidth(1)
        .moveTo(50, y)
        .lineTo(545, y)
        .stroke();

      y += 15;
      doc
        .fillColor('#475569')
        .fontSize(9)
        .font('Helvetica')
        .text('Subtotal:', 360, y)
        .fillColor('#0f172a')
        .text(`$${(invoiceData.subtotal || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}`, 460, y, { width: 75, align: 'right' });

      y += 18;
      doc
        .fillColor('#475569')
        .text('Tax:', 360, y)
        .fillColor('#0f172a')
        .text(`$${(invoiceData.tax_amount || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}`, 460, y, { width: 75, align: 'right' });

      if (invoiceData.discount_amount > 0) {
        y += 18;
        doc
          .fillColor('#475569')
          .text('Discount:', 360, y)
          .fillColor('#0f172a')
          .text(`-$${(invoiceData.discount_amount || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}`, 460, y, { width: 75, align: 'right' });
      }

      y += 22;
      doc
        .rect(350, y - 4, 195, 26)
        .fill('#eff6ff');

      doc
        .fillColor('#1e40af')
        .fontSize(11)
        .font('Helvetica-Bold')
        .text('Grand Total:', 360, y + 2)
        .text(`$${(invoiceData.total_amount || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}`, 460, y + 2, { width: 75, align: 'right' });

      // Notes & Footer
      y += 50;
      doc
        .fillColor('#475569')
        .fontSize(8)
        .font('Helvetica-Bold')
        .text('TERMS & INSTRUCTIONS', 50, y);

      doc
        .fillColor('#64748b')
        .fontSize(8)
        .font('Helvetica')
        .text(invoiceData.notes || 'Please send payments via Stripe or ACH Wire to Nexus Corporate Services Chase Operating Account.', 50, y + 12, { width: 495 });

      // Page Footer
      doc
        .fillColor('#94a3b8')
        .fontSize(8)
        .text('Nexus Corporate Services LLC | Confidential Enterprise Invoice | Generated via VaultPay Financial Core', 50, 780, { align: 'center' });

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
}
