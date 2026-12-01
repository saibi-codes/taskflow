import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import type { Task } from './types';
import { DEFAULT_COLUMNS, SEED_TASKS } from './types';

const DATA_DIR = join(process.cwd(), 'data');
const TASKS_FILE = join(DATA_DIR, 'tasks.json');
const COLUMNS_FILE = join(DATA_DIR, 'columns.json');

function ensureDataDir() {
  if (!existsSync(DATA_DIR)) {
    mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJSON<T>(file: string, fallback: T): T {
  ensureDataDir();
  if (!existsSync(file)) return fallback;
  try {
    return JSON.parse(readFileSync(file, 'utf-8')) as T;
  } catch {
    return fallback;
  }
}

function writeJSON<T>(file: string, data: T) {
  ensureDataDir();
  writeFileSync(file, JSON.stringify(data, null, 2), 'utf-8');
}

export function getTasks(): Task[] {
  return readJSON<Task[]>(TASKS_FILE, []);
}

export function getTask(id: string): Task | undefined {
  return getTasks().find((t) => t.id === id);
}

export function createTask(input: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Task {
  const tasks = getTasks();
  const now = new Date().toISOString();
  const task: Task = {
    ...input,
    id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    createdAt: now,
    updatedAt: now,
  };
  writeJSON(TASKS_FILE, [...tasks, task]);
  return task;
}

export function updateTask(
  id: string,
  updates: Partial<Omit<Task, 'id' | 'createdAt'>>
): Task | undefined {
  const tasks = getTasks();
  const idx = tasks.findIndex((t) => t.id === id);
  if (idx === -1) return undefined;
  const task: Task = { ...tasks[idx], ...updates, updatedAt: new Date().toISOString() };
  tasks[idx] = task;
  writeJSON(TASKS_FILE, tasks);
  return task;
}

export function deleteTask(id: string): boolean {
  const tasks = getTasks();
  const filtered = tasks.filter((t) => t.id !== id);
  if (filtered.length === tasks.length) return false;
  writeJSON(TASKS_FILE, filtered);
  return true;
}

export function getColumns() {
  return readJSON(COLUMNS_FILE, DEFAULT_COLUMNS);
}

export function seedIfEmpty() {
  if (getTasks().length === 0) {
    writeJSON(TASKS_FILE, []);
    SEED_TASKS.forEach((t) => createTask(t));
  }
}

export function resetStore() {
  writeJSON(TASKS_FILE, []);
  writeJSON(COLUMNS_FILE, DEFAULT_COLUMNS);
  seedIfEmpty();
}