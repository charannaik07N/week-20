import { NextResponse } from 'next/server';
import { mockClients } from '@/dev/mock/clients';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search');

  let clients = [...mockClients];
  if (search) {
    const q = search.toLowerCase();
    clients = clients.filter(
      (c) =>
        c.company_name.toLowerCase().includes(q) ||
        c.contact_name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q)
    );
  }

  return NextResponse.json({ success: true, data: clients });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const newClient = {
      id: `cli_${Date.now()}`,
      ...body,
      outstanding_balance: 0.0,
      total_paid: 0.0,
      status: 'active',
      created_at: new Date().toISOString(),
    };
    mockClients.unshift(newClient);
    return NextResponse.json({ success: true, data: newClient }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
