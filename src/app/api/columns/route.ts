import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { getColumns } from '@/lib/store';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('taskflow_session')?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const columns = getColumns();
    return NextResponse.json({ columns });
  } catch (error) {
    console.error('Get columns error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}