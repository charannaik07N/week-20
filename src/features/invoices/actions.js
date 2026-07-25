'use server';

import { revalidatePath } from 'next/cache';
import { mockInvoices } from '@/dev/mock/invoices';

export async function createInvoiceAction(formData) {
  try {
    const nextSeq = String(mockInvoices.length + 1).padStart(3, '0');
    const newInvoice = {
      id: `INV-2026-${nextSeq}`,
      ...formData,
      status: formData.status || 'pending',
      created_at: new Date().toISOString(),
    };
    mockInvoices.unshift(newInvoice);
    revalidatePath('/admin/invoices');
    revalidatePath('/client/invoices');
    return { success: true, invoice: newInvoice };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function updateInvoiceStatusAction(invoiceId, status) {
  try {
    const inv = mockInvoices.find((i) => i.id === invoiceId);
    if (inv) {
      inv.status = status;
    }
    revalidatePath('/admin/invoices');
    revalidatePath('/client/invoices');
    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
}
