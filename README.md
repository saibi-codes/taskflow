# TaskFlow — Full-Stack Kanban Task Manager

A collaborative task management application with real-time updates, team workspaces, and Kanban boards — built as a portfolio project demonstrating full-stack proficiency.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## 🚀 Features

- **Drag-and-Drop Kanban Board** — Smooth task movement between columns (Backlog → To Do → In Progress → Review → Done)
- **Full CRUD Operations** — Create, read, update, delete tasks with validation
- **JWT Authentication** — Secure signup/signin with HttpOnly cookies
- **Task Details** — Priority levels (Low/Medium/High/Urgent), assignees, due dates, descriptions
- **Responsive Design** — Works on desktop and mobile
- **Dark Mode** — Automatic theme switching based on system preference
- **File-based Storage** — Zero-config JSON persistence (no database setup required)
- **RESTful API** — Clean API routes with proper error handling

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Auth | JWT (custom implementation) |
| Storage | JSON files (file-based) |
| Code Quality | ESLint |

## 📦 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/saibi-codes/taskflow.git
cd taskflow

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Demo Login

Use the demo account to explore without registering:
- **Email:** `demo@taskflow.app`
- **Password:** `demo1234`

Or click "Continue as Demo User" on the sign-in page.

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── signin/route.ts     # POST - User login
│   │   │   ├── signup/route.ts     # POST - User registration
│   │   │   ├── signout/route.ts    # POST - User logout
│   │   │   └── me/route.ts         # GET - Current user session
│   │   ├── tasks/
│   │   │   ├── route.ts            # GET/POST - List/create tasks
│   │   │   └── [id]/route.ts       # GET/PATCH/DELETE - Single task
│   │   └── columns/route.ts        # GET - Board columns
│   ├── auth/
│   │   ├── signin/page.tsx         # Login page
│   │   └── signup/page.tsx         # Registration page
│   ├── tasks/page.tsx              # Kanban board (protected)
│   ├── layout.tsx                  # Root layout
│   ├── page.tsx                    # Landing page
│   └── globals.css                 # Global styles
├── components/
│   ├── TaskBoard.tsx               # Main board orchestrator
│   ├── TaskColumn.tsx              # Single Kanban column
│   └── TaskCard.tsx                # Individual task card
└── lib/
    ├── auth.ts                     # JWT utilities
    ├── store.ts                    # File-based data persistence
    ├── types.ts                    # TypeScript types & constants
    └── users.ts                    # User management
```

## 🔌 API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signin` | Login with email/password |
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/signout` | Logout (clears cookie) |
| GET | `/api/auth/me` | Get current user session |

### Tasks

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | List all tasks |
| POST | `/api/tasks` | Create new task |
| GET | `/api/tasks/:id` | Get single task |
| PATCH | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

### Columns

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/columns` | Get board columns |

## 🏗 Architecture Overview

### Data Flow

```
Client (React) → API Routes (Next.js) → File Store (JSON) → Response
```

### Authentication Flow

1. User submits credentials → `/api/auth/signin`
2. Server validates against stored users
3. JWT token generated → Set as HttpOnly cookie
4. Subsequent requests include cookie automatically
5. `/api/auth/me` validates token → Returns user data

### Task Status Mapping

| Column ID | Column Name | Task Status |
|-----------|-------------|-------------|
| `col-1` | Backlog | `TODO` |
| `col-2` | To Do | `TODO` |
| `col-3` | In Progress | `IN_PROGRESS` |
| `col-4` | Review | `IN_PROGRESS` |
| `col-5` | Done | `DONE` |

## 🔧 Environment Variables

Create a `.env` file (see `.env.example`):

```env
NEXTAUTH_SECRET="your-secret-key-change-in-production"
NEXTAUTH_URL="http://localhost:3000"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## 🧪 Testing

```bash
# Type checking
npx tsc --noEmit

# Linting
npm run lint

# Build for production
npm run build
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

The app works on any platform supporting Node.js (Vercel, Railway, Render, Docker, etc.).

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

## 👨‍💻 Author

**Muhammad Sohaib Naeem**
- GitHub: [@saibi-codes](https://github.com/saibi-codes)
- LinkedIn: [muhammad-sohaib-naeem](https://linkedin.com/in/muhammad-sohaib-naeem)
- Email: msohaib043@gmail.com

---

Built as a portfolio project demonstrating full-stack development skills.