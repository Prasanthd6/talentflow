# TalentFlow AI

**Enterprise SaaS Recruitment Intelligence Platform**

A full-stack portfolio project demonstrating modern frontend engineering, REST API design, MongoDB schema design, JWT authentication, RBAC, and recruitment analytics.

Inspired by Greenhouse, Ashby, Lever, Workday, and SmartRecruiters.

---

## Status

🟢 **Module 3 Complete** — App shell, executive dashboard, and demo data are live.

---

## Quick Start

### Prerequisites

- Node.js 20+
- MongoDB Atlas account (free tier) **or** Docker for local MongoDB

### 1. Clone and install

```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure environment

```bash
# Backend
cp backend/.env.example backend/.env
# Edit MONGODB_URI with your MongoDB Atlas connection string

# Frontend
cp frontend/.env.example frontend/.env
```

### 3. Start MongoDB (choose one)

**Option A — MongoDB Atlas (recommended):**
1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Copy the connection string into `backend/.env` as `MONGODB_URI`

**Option B — Docker:**
```bash
docker compose up -d
# Uses mongodb://localhost:27017/talentflow (default in .env.example)
```

### 4. Run the apps

```bash
# Terminal 1 — API (http://localhost:5000)
cd backend && npm run dev

# Terminal 2 — Frontend (http://localhost:5173)
cd frontend && npm run dev
```

### 5. Verify Module 1

- Open [http://localhost:5173](http://localhost:5173) — "Hello TalentFlow AI" with theme toggle
- Health check: [http://localhost:5000/api/v1/health](http://localhost:5000/api/v1/health)
- API health card on the frontend should show **Backend connected** (Database: connected once MongoDB URI is set)

---

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React, TypeScript, Tailwind CSS, ShadCN UI, Redux Toolkit, React Query, Recharts |
| Backend | Node.js, Express.js, TypeScript, Mongoose |
| Database | MongoDB Atlas |
| Auth | JWT + Role-Based Access Control |
| Deployment | Vercel (frontend) · Render (backend) |

---

## Documentation

| Document | Description |
|----------|-------------|
| [System Architecture](./docs/01-system-architecture.md) | High-level design, RBAC, auth flow, deployment |
| [Database Design](./docs/02-database-design.md) | MongoDB schemas, indexes, relationships |
| [API Design](./docs/03-api-design.md) | REST endpoints, request/response contracts |
| [Folder Structure](./docs/04-folder-structure.md) | Frontend + backend project layout |
| [UI Wireframes](./docs/05-ui-wireframes.md) | Layout wireframes, design system, component inventory |
| [Frontend Plan](./docs/06-frontend-plan.md) | React implementation phases and patterns |
| [Backend Plan](./docs/07-backend-plan.md) | Express layered architecture plan |
| [Development Roadmap](./docs/08-development-roadmap.md) | 6-week module-by-module build schedule |

---

## Roles

| Role | Access |
|------|--------|
| **Admin** | Full platform management |
| **Recruiter** | Jobs, candidates, interviews, assessments |
| **Hiring Manager** | Review candidates, submit feedback |
| **Viewer** | Read-only access |

---

## Core Modules

- Authentication (Login, Register, JWT, RBAC)
- Executive Dashboard (KPIs, hiring funnel, metrics)
- Candidate Management (CRUD, search, filters, timeline)
- Job Management (lifecycle, analytics)
- Assessment Analytics (charts, pass rates)
- AI Match Score (skill-based matching engine)
- Notification Center
- Activity Feed
- Settings (profile, org, theme)

---

## License

MIT — Portfolio project
