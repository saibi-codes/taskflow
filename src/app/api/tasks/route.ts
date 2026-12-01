import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { getTasks, createTask, seedIfEmpty } from '@/lib/store';
import type { Task } from '@/lib/types';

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

    seedIfEmpty();
    const tasks = getTasks();

    return NextResponse.json({ tasks });
  } catch (error) {
    console.error('Get tasks error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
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

    const body = await request.json();
    const { title, description, priority, status, assignee, dueDate } = body;

    if (!title || !status) {
      return NextResponse.json(
        { error: 'Title and status are required' },
        { status: 400 }
      );
    }

    const taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'> = {
      title,
      description: description || '',
      priority: priority || 'MEDIUM',
      status,
      assignee: assignee || 'Unassigned',
      dueDate: dueDate || null,
      position: 0,
    };

    const task = createTask(taskData);
    return NextResponse.json({ task }, { status: 201 });
  } catch (error) {
    console.error('Create task error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}