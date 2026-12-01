import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import { hashPassword, verifyPassword } from './auth';

const DATA_DIR = join(process.cwd(), 'data');
const USERS_FILE = join(DATA_DIR, 'users.json');

export type User = {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  createdAt: string;
};

function ensureDataDir() {
  if (!existsSync(DATA_DIR)) {
    mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readUsers(): User[] {
  ensureDataDir();
  if (!existsSync(USERS_FILE)) return [];
  try {
    return JSON.parse(readFileSync(USERS_FILE, 'utf-8')) as User[];
  } catch {
    return [];
  }
}

function writeUsers(users: User[]) {
  ensureDataDir();
  writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8');
}

export function findUserByEmail(email: string): User | undefined {
  return readUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function findUserById(id: string): User | undefined {
  return readUsers().find((u) => u.id === id);
}

export function createUser(name: string, email: string, password: string): User {
  const users = readUsers();
  const user: User = {
    id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    email: email.toLowerCase(),
    name,
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  };
  writeUsers([...users, user]);
  return user;
}

export function authenticate(email: string, password: string): User | null {
  const user = findUserByEmail(email);
  if (!user) return null;
  if (!verifyPassword(password, user.passwordHash)) return null;
  return user;
}

export function seedDemoUser(): void {
  const users = readUsers();
  if (!users.some((u) => u.email === 'demo@taskflow.app')) {
    createUser('Demo User', 'demo@taskflow.app', 'demo1234');
  }
}

export function publicUser(user: User) {
  return { id: user.id, email: user.email, name: user.name };
}