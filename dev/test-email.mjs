import nodemailer from 'nodemailer';
import fs from 'fs';

// Parse .env
if (fs.existsSync('.env')) {
  const envConfig = fs.readFileSync('.env', 'utf8');
  for (const line of envConfig.split('\n')) {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#')) {
      const idx = trimmed.indexOf('=');
      if (idx !== -1) {
        const key = trimmed.substring(0, idx).trim();
        let val = trimmed.substring(idx + 1).trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          val = val.substring(1, val.length - 1);
        }
        process.env[key] = val;
      }
    }
  }
}

async function runTest() {
  let user = process.env.SMTP_USER;
  let pass = process.env.SMTP_PASS;
  let host = process.env.SMTP_HOST || 'smtp.ethereal.email';
  let port = Number(process.env.SMTP_PORT || '587');

  // Create transporter
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: false,
    auth: {
      user,
      pass,
    },
  });

  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || '"Nexus Billing" <billing@nexus-corp.com>',
      to: 'test@example.com',
      subject: 'VaultPay Test Email',
      text: 'This is a test email from VaultPay.',
      html: '<div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;"><h2 style="color: #2563eb;">VaultPay Financial Core</h2><p>This is a test transaction email sent via Nodemailer & Ethereal SMTP.</p></div>',
    });

    console.log('Message Sent! Message ID:', info.messageId);
    const previewUrl = nodemailer.getTestMessageUrl(info);
    console.log('Preview URL:', previewUrl);
    return previewUrl;
  } catch (err) {
    console.error('Error with provided credentials, generating fresh Ethereal account...', err.message);
    const testAccount = await nodemailer.createTestAccount();
    const dynamicTransporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });

    const info = await dynamicTransporter.sendMail({
      from: `"VaultPay Test" <${testAccount.user}>`,
      to: 'test@example.com',
      subject: 'VaultPay Test Email',
      text: 'This is a test email from VaultPay.',
      html: '<div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;"><h2 style="color: #2563eb;">VaultPay Financial Core</h2><p>This is a test transaction email sent via Nodemailer & Ethereal SMTP.</p></div>',
    });

    console.log('Message Sent via Fresh Ethereal Account! Message ID:', info.messageId);
    const previewUrl = nodemailer.getTestMessageUrl(info);
    console.log('Preview URL:', previewUrl);
    return previewUrl;
  }
}

runTest();
