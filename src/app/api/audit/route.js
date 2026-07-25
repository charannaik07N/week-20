import { NextResponse } from 'next/server';
import { mockAuditLogs } from '@/dev/mock/audit-logs';

export async function GET() {
  return NextResponse.json({ success: true, data: mockAuditLogs });
}
