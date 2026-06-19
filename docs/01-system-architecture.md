# TalentFlow AI — System Architecture

> **Version:** 1.0  
> **Status:** Planning Phase  
> **Author:** Architecture Review  
> **Last Updated:** June 2026

---

## 1. Executive Summary

TalentFlow AI is a **multi-tenant B2B SaaS** recruitment intelligence platform. Hiring teams use it to manage jobs, candidates, assessments, interviews, and analytics — with role-based access for Admins, Recruiters, Hiring Managers, and Viewers.

This document defines the **high-level system design** before implementation begins.

---

## 2. Architecture Style

| Layer | Pattern | Rationale |
|-------|---------|-----------|
| Frontend | SPA + Feature Modules | Fast UX, code splitting, team scalability |
| Backend | Layered REST API | Clear separation: routes → controllers → services → repositories |
| Database | Document Store (MongoDB) | Flexible schemas for candidates, timelines, nested assessments |
| Auth | JWT (Access + Refresh) | Stateless API, works well with SPA + mobile |
| Deployment | Split (Vercel + Render) | Industry-standard for React + Node stacks |

### Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           CLIENT TIER                                   │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │  React SPA (Vercel)                                              │   │
│  │  • React Router  • Redux Toolkit  • React Query  • ShadCN UI     │   │
│  └───────────────────────────────┬──────────────────────────────────┘   │
└──────────────────────────────────┼──────────────────────────────────────┘
                                   │ HTTPS / REST / JSON
                                   ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                           API TIER (Render)                             │
│  ┌─────────────┐  ┌──────────────┐  ┌─────────────┐  ┌─────────────┐   │
│  │ Middleware  │→ │ Controllers  │→ │  Services   │→ │Repositories │   │
│  │ Auth, RBAC  │  │ HTTP handlers│  │ Business    │  │ MongoDB     │   │
│  │ Validation  │  │              │  │ Logic       │  │ Queries     │   │
│  └─────────────┘  └──────────────┘  └─────────────┘  └──────┬──────┘   │
└───────────────────────────────────────────────────────────────┼─────────┘
                                                                │
                                   ┌────────────────────────────┘
                                   ▼
                    ┌──────────────────────────────┐
                    │     MongoDB Atlas            │
                    │  • Users  • Jobs  • Candidates│
                    │  • Assessments • Interviews   │
                    │  • Notifications • Activity   │
                    └──────────────────────────────┘
```

---

## 3. Multi-Tenancy Model

Every business entity is scoped to an **Organization**.

```
Organization (tenant)
  ├── Users (with roles)
  ├── Jobs
  ├── Candidates
  ├── Assessments
  ├── Interviews
  ├── Notifications
  └── Activity Logs
```

**Rule:** Every API query MUST include `organizationId` from the authenticated user's JWT. Never trust client-supplied org IDs without validation.

---

## 4. Role-Based Access Control (RBAC)

| Resource / Action | Admin | Recruiter | Hiring Manager | Viewer |
|-------------------|:-----:|:---------:|:--------------:|:------:|
| Manage users & org settings | ✅ | ❌ | ❌ | ❌ |
| CRUD jobs | ✅ | ✅ | ❌ | 👁 |
| CRUD candidates | ✅ | ✅ | ✏️ (notes, stage) | 👁 |
| Schedule interviews | ✅ | ✅ | ✅ | 👁 |
| View assessments | ✅ | ✅ | ✅ | 👁 |
| Send offers | ✅ | ✅ | ❌ | 👁 |
| Dashboard & analytics | ✅ | ✅ | ✅ | 👁 |
| Activity logs | ✅ | ✅ | ✅ | 👁 |

**Legend:** ✅ Full | ✏️ Partial | 👁 Read-only | ❌ Denied

### Permission Implementation Strategy

```typescript
// Backend: middleware chain
authenticate → authorize(['recruiter', 'admin']) → validate → controller

// Frontend: route guards + component-level checks
<ProtectedRoute roles={['admin', 'recruiter']} />
<CanAccess permission="jobs:create">...</CanAccess>
```

---

## 5. Authentication Flow

```
┌──────────┐    POST /auth/login     ┌──────────┐
│  Client  │ ────────────────────────► │   API    │
└──────────┘                           └────┬─────┘
     ▲                                      │
     │         { accessToken, refreshToken }│
     └──────────────────────────────────────┘

Access Token:  15 min  → stored in memory (Redux)
Refresh Token: 7 days  → httpOnly cookie OR secure storage
```

### Session Persistence

1. On app load → check refresh token → call `POST /auth/refresh`
2. On 401 from API → Axios interceptor attempts refresh once
3. On refresh failure → redirect to `/login`

---

## 6. State Management Strategy

| Concern | Tool | Why |
|---------|------|-----|
| Auth, theme, UI shell | **Redux Toolkit** | Global, synchronous, persists across routes |
| Server data (jobs, candidates) | **React Query** | Caching, invalidation, loading/error states |
| Form state | **React Hook Form** | Performance, validation integration |
| URL state (filters, pagination) | **React Router search params** | Shareable URLs, browser back/forward |

**Golden Rule:** Redux holds *who* the user is. React Query holds *what* the data is.

---

## 7. Real-Time vs Polling

**Phase 1 (MVP):** Polling for notifications every 60s + manual refresh.  
**Phase 2 (Enhancement):** WebSocket or Server-Sent Events for live activity feed.

Do not over-engineer real-time in v1. Portfolio reviewers care more about solid architecture than WebSockets on day one.

---

## 8. AI Match Score Engine

Deterministic algorithm (not LLM-dependent for v1):

```
matchScore = (matchedSkills / requiredJobSkills) × 100

skillGap   = requiredJobSkills - candidateSkills
recommendation = score >= 80 ? "Strong Fit"
               : score >= 60 ? "Moderate Fit"
               : score >= 40 ? "Potential Fit"
               : "Weak Fit"
```

**Location:** Backend service (`services/matchScore.service.ts`) — single source of truth. Frontend displays results only.

Optional Phase 2: Weight skills (required vs nice-to-have), experience years, location match.

---

## 9. Cross-Cutting Concerns

### Error Handling

```
API Response Envelope:
{
  "success": boolean,
  "data": T | null,
  "error": { "code": string, "message": string, "details"?: any } | null,
  "meta": { "page", "limit", "total" } // for paginated responses
}
```

### Logging

- **Backend:** Winston or Pino — structured JSON logs
- **Frontend:** Error boundary + optional Sentry integration (Phase 2)

### Security Checklist

- [ ] Helmet.js for HTTP headers
- [ ] Rate limiting on auth routes
- [ ] Input validation (Zod/Joi) on every endpoint
- [ ] CORS whitelist (Vercel domain only in prod)
- [ ] Password hashing (bcrypt, cost factor 12)
- [ ] No sensitive data in JWT payload

---

## 10. Deployment Architecture

```
                    ┌─────────────┐
   Users ──────────►│   Vercel    │  talentflow-ai.vercel.app
                    │  (Frontend) │
                    └──────┬──────┘
                           │ API calls
                           ▼
                    ┌─────────────┐
                    │   Render    │  api.talentflow-ai.com
                    │  (Backend)  │
                    └──────┬──────┘
                           │
                           ▼
                    ┌─────────────┐
                    │ MongoDB     │
                    │ Atlas       │
                    └─────────────┘
```

### Environment Variables

| Service | Key Variables |
|---------|---------------|
| Frontend | `VITE_API_URL`, `VITE_APP_NAME` |
| Backend | `MONGODB_URI`, `JWT_SECRET`, `JWT_REFRESH_SECRET`, `CORS_ORIGIN`, `NODE_ENV` |

---

## 11. Non-Functional Requirements

| Requirement | Target |
|-------------|--------|
| First Contentful Paint | < 2s on 4G |
| API response (list endpoints) | < 300ms p95 |
| Lighthouse Accessibility | ≥ 90 |
| Mobile breakpoints | 320px, 768px, 1024px, 1280px |
| Browser support | Chrome, Firefox, Safari, Edge (last 2 versions) |

---

## 12. Technology Decision Log

| Decision | Choice | Alternatives Considered | Reason |
|----------|--------|------------------------|--------|
| UI Library | ShadCN + Tailwind | MUI, Ant Design | Full design control, modern SaaS look |
| State (server) | React Query | RTK Query, SWR | Best DX for cache invalidation |
| Validation | Zod (shared types) | Joi, Yup | TypeScript-first, can share FE/BE |
| Charts | Recharts | Chart.js, Nivo | React-native, composable |
| ORM | Mongoose | Native driver | Schema validation, middleware hooks |

---

## Next Document

→ [02-database-design.md](./02-database-design.md)
