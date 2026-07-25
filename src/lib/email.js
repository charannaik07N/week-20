import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.ethereal.email',
  port: parseInt(process.env.SMTP_PORT || '587', 10),
  secure: false,
  auth: {
    user: process.env.SMTP_USER || 'mock_user@nexus.com',
    pass: process.env.SMTP_PASS || 'mock_pass',
  },
});

export async function sendReceiptEmail({ toEmail, clientName, invoiceId, amount, receiptPdfBuffer }) {
  const fromEmail = process.env.EMAIL_FROM || '"Nexus Billing" <billing@nexus-corp.com>';

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #0f172a; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px;">
      <h2 style="color: #2563eb; margin-top: 0;">Payment Received - Thank You!</h2>
      <p>Dear ${clientName || 'Valued Client'},</p>
      <p>We have successfully processed your payment for invoice <strong>${invoiceId}</strong> in the amount of <strong>$${amount?.toLocaleString()}</strong>.</p>
      
      <div style="background-color: #f8fafc; border-left: 4px solid #2563eb; padding: 16px; margin: 20px 0; border-radius: 4px;">
        <p style="margin: 0 0 8px 0; font-weight: bold;">Payment Summary</p>
        <p style="margin: 0;">Invoice ID: ${invoiceId}</p>
        <p style="margin: 0;">Amount Paid: $${amount?.toLocaleString()}</p>
        <p style="margin: 0;">Status: Paid & Verified</p>
      </div>

      <p>Your official PDF receipt is attached to this email for your records.</p>
      
      <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
      <p style="font-size: 12px; color: #64748b;">
        Nexus Corporate Services LLC &bull; 350 5th Ave, New York, NY 10118<br />
        This is an automated transaction receipt sent via VaultPay Financial Core.
      </p>
    </div>
  `;

  try {
    if (!process.env.SMTP_HOST) {
      console.log(`[MOCK EMAIL DISPATCH] Receipt sent to ${toEmail} for invoice ${invoiceId}`);
      return { success: true, messageId: 'mock-msg-123' };
    }

    const info = await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      subject: `Payment Receipt: ${invoiceId} - Nexus Corporate Services`,
      html: htmlContent,
      attachments: receiptPdfBuffer
        ? [
            {
              filename: `Receipt-${invoiceId}.pdf`,
              content: receiptPdfBuffer,
              contentType: 'application/pdf',
            },
          ]
        : [],
    });

    const previewUrl = nodemailer.getTestMessageUrl(info);
    if (previewUrl) {
      console.log(`[ETHEREAL EMAIL PREVIEW] ${previewUrl}`);
    }

    return { success: true, messageId: info.messageId, previewUrl };
  } catch (error) {
    console.error('Failed to send receipt email:', error);
    return { success: false, error: error.message };
  }
}
