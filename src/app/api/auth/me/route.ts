import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { findUserById, publicUser } from '@/lib/users';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('taskflow_session')?.value;

    if (!token) {
      return NextResponse.json({ user: null });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ user: null });
    }

    const user = findUserById(payload.userId);
    if (!user) {
      return NextResponse.json({ user: null });
    }

    return NextResponse.json({ user: publicUser(user) });
  } catch (error) {
    console.error('Me error:', error);
    return NextResponse.json({ user: null });
  }
}