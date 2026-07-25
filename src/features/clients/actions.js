'use server';

import { revalidatePath } from 'next/cache';
import { mockClients } from '@/dev/mock/clients';

export async function createClientAction(clientData) {
  try {
    const newClient = {
      id: `cli_${Date.now()}`,
      ...clientData,
      outstanding_balance: 0.0,
      total_paid: 0.0,
      status: 'active',
      created_at: new Date().toISOString(),
    };
    mockClients.unshift(newClient);
    revalidatePath('/admin/clients');
    return { success: true, client: newClient };
  } catch (err) {
    return { success: false, error: err.message };
  }
}
