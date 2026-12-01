export type Task = {
  id: string;
  title: string;
  description: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  status: 'TODO' | 'IN_PROGRESS' | 'DONE';
  assignee: string;
  dueDate: string | null;
  position: number;
  createdAt: string;
  updatedAt: string;
};

export type Column = {
  id: string;
  name: string;
  color: string;
};

export type Workspace = {
  id: string;
  name: string;
  description: string;
};

export const PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'URGENT'] as const;
export const STATUSES = ['TODO', 'IN_PROGRESS', 'DONE'] as const;

export const DEFAULT_COLUMNS: Column[] = [
  { id: 'col-1', name: 'Backlog', color: '#6b7280' },
  { id: 'col-2', name: 'To Do', color: '#3b82f6' },
  { id: 'col-3', name: 'In Progress', color: '#f59e0b' },
  { id: 'col-4', name: 'Review', color: '#8b5cf6' },
  { id: 'col-5', name: 'Done', color: '#22c55e' },
];

export const SEED_TASKS: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>[] = [
  { title: 'Set up project repository', description: 'Initialize Git, create README, add .gitignore', priority: 'HIGH', status: 'DONE', assignee: 'Sohaib', dueDate: null, position: 0 },
  { title: 'Design database schema', description: 'Prisma models for Users, Workspaces, Projects, Tasks', priority: 'HIGH', status: 'DONE', assignee: 'Sohaib', dueDate: null, position: 1 },
  { title: 'Implement authentication', description: 'NextAuth.js with credentials provider, JWT sessions', priority: 'HIGH', status: 'IN_PROGRESS', assignee: 'Sohaib', dueDate: '2025-01-15', position: 0 },
  { title: 'Build Kanban board UI', description: 'Drag-and-drop columns, task cards, optimistic updates', priority: 'MEDIUM', status: 'TODO', assignee: 'Sohaib', dueDate: '2025-01-20', position: 0 },
  { title: 'Add real-time updates', description: 'WebSocket integration for live collaboration', priority: 'MEDIUM', status: 'TODO', assignee: 'Sohaib', dueDate: '2025-01-25', position: 1 },
  { title: 'Write unit tests', description: 'Jest + React Testing Library for API routes and components', priority: 'LOW', status: 'TODO', assignee: 'Sohaib', dueDate: '2025-02-01', position: 2 },
  { title: 'Deploy to production', description: 'Vercel for frontend, Railway/Render for database', priority: 'HIGH', status: 'TODO', assignee: 'Sohaib', dueDate: '2025-02-10', position: 3 },
];