# TalentFlow AI — Development Roadmap

> 6-week module-by-module plan for a portfolio-ready MVP

---

## Guiding Principles

1. **Vertical slices over horizontal layers** — Ship auth end-to-end before building all models
2. **Backend first for each module** — API ready before frontend consumes it
3. **Demo-ready at every milestone** — Seed data so the app always looks alive
4. **Don't gold-plate** — MVP features first, enhancements later

---

## Timeline Overview

```
Week 1   ████████░░░░░░░░  Foundation + Auth
Week 2   ░░░░████████░░░░  App Shell + Dashboard
Week 3   ░░░░░░░░████████  Candidates + Jobs
Week 4   ░░░░░░░░░░░░████  Assessments + Interviews + Match Score
Week 5   ░░░░░░░░░░░░░░██  Notifications + Activity + Settings
Week 6   ░░░░░░░░░░░░░░░░  Polish + Deploy + Portfolio Docs
```

---

## Module 1: Foundation (Week 1, Days 1–2)

### Goals
- Monorepo structure live
- Both apps boot successfully
- MongoDB connected

### Backend Tasks
- [ ] Initialize Express + TypeScript project
- [ ] Configure Mongoose connection
- [ ] Environment validation with Zod
- [ ] Health check endpoint
- [ ] Global error handler + logger
- [ ] ApiResponse utility

### Frontend Tasks
- [ ] Initialize Vite + React + TypeScript
- [ ] Install and configure Tailwind + ShadCN
- [ ] Set up path aliases
- [ ] Create providers (Redux, React Query, Theme)
- [ ] Configure Axios instance

### Exit Criteria
✅ `GET /api/v1/health` returns 200  
✅ Frontend renders "Hello TalentFlow" with theme toggle

---

## Module 2: Authentication (Week 1, Days 3–7)

### Goals
- Full auth flow working end-to-end
- RBAC middleware ready
- Protected routes on frontend

### Backend Tasks
- [ ] Organization + User models
- [ ] Register (creates org + admin)
- [ ] Login / Logout
- [ ] JWT access + refresh token flow
- [ ] Forgot / Reset password (mock email in dev)
- [ ] `authenticate` + `authorize` middleware
- [ ] `GET /auth/me`

### Frontend Tasks
- [ ] Auth Redux slice
- [ ] Login, Register, Forgot Password pages
- [ ] Axios token interceptors + refresh logic
- [ ] ProtectedRoute component
- [ ] Redirect logic (authenticated → dashboard)

### Exit Criteria
✅ Can register, login, logout  
✅ Refresh token renews session on page reload  
✅ Unauthorized roles get 403 from API

---

## Module 3: App Shell & Layout (Week 2, Days 1–3)

### Goals
- Production-quality navigation shell
- Dark/light mode
- Command palette stub

### Frontend Tasks
- [ ] DashboardLayout (sidebar + navbar)
- [ ] Sidebar navigation with active states
- [ ] TopNavbar (search, notifications placeholder, user menu)
- [ ] Breadcrumbs component
- [ ] Mobile responsive sidebar (sheet/drawer)
- [ ] Command palette (cmdk) — navigation only
- [ ] Lazy-loaded route structure
- [ ] 404 page

### Exit Criteria
✅ Navigate between all routes (placeholder pages OK)  
✅ Sidebar collapses on desktop  
✅ Mobile bottom nav or hamburger menu works

---

## Module 4: Dashboard (Week 2, Days 4–7)

### Goals
- Executive dashboard with real aggregated data
- Charts rendering from API

### Backend Tasks
- [ ] Dashboard service with aggregation pipelines
- [ ] `GET /dashboard/stats`
- [ ] `GET /dashboard/funnel`
- [ ] `GET /dashboard/metrics`
- [ ] `GET /dashboard/recent-activity`
- [ ] Seed script v1 (enough data for meaningful charts)

### Frontend Tasks
- [ ] StatsGrid with 7 StatCards
- [ ] HiringFunnelChart (Recharts)
- [ ] MetricsPanel with KPIs
- [ ] RecentActivity widget
- [ ] Loading skeletons
- [ ] Date range filter (optional)

### Exit Criteria
✅ Dashboard shows real numbers from seeded DB  
✅ Funnel chart renders all 6 stages  
✅ Looks impressive in a screenshot

---

## Module 5: Candidate Management (Week 3, Days 1–4)

### Goals
- Full candidate CRUD with search, filter, sort, pagination
- Candidate profile page with timeline

### Backend Tasks
- [ ] Candidate model + repository
- [ ] CRUD endpoints
- [ ] Search (text index) + filters + pagination
- [ ] Stage update with history tracking
- [ ] Bulk actions endpoint
- [ ] Notes endpoint
- [ ] Apply to job + match score integration
- [ ] Activity logging on all mutations

### Frontend Tasks
- [ ] CandidatesPage with DataTable
- [ ] FilterPanel (stage, status, job, match score)
- [ ] Search with debounce
- [ ] Bulk action bar
- [ ] CandidateDetailPage with tabs
- [ ] CandidateTimeline component
- [ ] Create/Edit candidate modal or page
- [ ] MatchScoreBar + skill gap badges

### Exit Criteria
✅ Can CRUD candidates with all table features  
✅ Profile page shows full history  
✅ Match score displays when applied to job

---

## Module 6: Job Management (Week 3, Days 5–7 + Week 4, Day 1)

### Goals
- Job lifecycle (draft → published → closed → archived)
- Per-job analytics

### Backend Tasks
- [ ] Job model + repository
- [ ] CRUD + publish/close/archive actions
- [ ] `GET /jobs/:id/analytics`
- [ ] `GET /jobs/:id/candidates`
- [ ] Applicant count denormalization

### Frontend Tasks
- [ ] JobsPage with status tabs
- [ ] JobCard component
- [ ] CreateJobPage with form validation
- [ ] JobDetailPage with analytics tab
- [ ] Job-specific funnel chart

### Exit Criteria
✅ Full job lifecycle works  
✅ Job analytics show applicant funnel  
✅ Candidates linked to jobs visible on job detail

---

## Module 7: AI Match Score (Week 4, Day 2)

### Goals
- Deterministic matching engine
- Visual display on candidate profile and table

### Backend Tasks
- [ ] `matchScore.service.ts` with algorithm
- [ ] `GET /match-score/:candidateId/:jobId`
- [ ] Auto-compute on apply-to-job

### Frontend Tasks
- [ ] MatchScoreBar component (color-coded)
- [ ] Skill gap badges
- [ ] Recommendation label (Strong/Moderate/Potential/Weak Fit)

### Exit Criteria
✅ Match score computes correctly for test cases  
✅ Visible in candidate table and profile

---

## Module 8: Assessments (Week 4, Days 3–4)

### Goals
- Assessment assignment and analytics dashboard

### Backend Tasks
- [ ] Assessment model + CRUD
- [ ] Submit assessment (simulated scoring)
- [ ] `GET /assessments/analytics` with chart data

### Frontend Tasks
- [ ] AssessmentsPage with metrics cards
- [ ] Bar, Pie, Line, Area charts (Recharts)
- [ ] Assessment list table

### Exit Criteria
✅ Analytics page with 4 chart types  
✅ Metrics cards show correct aggregates

---

## Module 9: Interviews (Week 4, Days 5–7)

### Goals
- Schedule, manage, and feedback on interviews

### Backend Tasks
- [ ] Interview model + CRUD
- [ ] Schedule with interviewer assignment
- [ ] Feedback submission
- [ ] Cancel interview

### Frontend Tasks
- [ ] InterviewsPage (upcoming + past tabs)
- [ ] InterviewScheduler modal
- [ ] Feedback form
- [ ] Dashboard "Upcoming Interviews" widget

### Exit Criteria
✅ Can schedule interview from candidate profile  
✅ Feedback saves and displays rating

---

## Module 10: Notifications (Week 5, Days 1–2)

### Goals
- Notification center with read/unread state

### Backend Tasks
- [ ] Notification model
- [ ] Auto-create notifications from domain events
- [ ] List, unread count, mark read endpoints

### Frontend Tasks
- [ ] NotificationDropdown in navbar
- [ ] Unread badge count (polling)
- [ ] Mark read / mark all read

### Exit Criteria
✅ Applying, scheduling, completing triggers notifications  
✅ Badge count updates

---

## Module 11: Activity Feed (Week 5, Day 3)

### Goals
- Audit trail visible in UI

### Backend Tasks
- [ ] ActivityLog model (append-only)
- [ ] Log all significant actions (already wired in prior modules)
- [ ] `GET /activity` with pagination

### Frontend Tasks
- [ ] ActivityFeed component (dashboard + dedicated view)
- [ ] Entity-specific timeline on detail pages

### Exit Criteria
✅ Login, CRUD, stage changes appear in feed

---

## Module 12: Settings (Week 5, Days 4–5)

### Goals
- User profile, org settings, theme, notification prefs

### Backend Tasks
- [ ] Profile update + password change
- [ ] Organization settings (admin only)
- [ ] Notification preferences

### Frontend Tasks
- [ ] SettingsPage with tabbed layout
- [ ] ProfileSettings form
- [ ] OrganizationSettings (admin)
- [ ] ThemeSettings (light/dark/system)
- [ ] NotificationSettings toggles

### Exit Criteria
✅ Profile updates persist  
✅ Theme preference survives reload

---

## Module 13: User Management (Week 5, Day 6–7)

### Goals
- Admin can manage team members

### Backend Tasks
- [ ] User CRUD (admin only)
- [ ] Role assignment
- [ ] Deactivate user

### Frontend Tasks
- [ ] Team settings tab (admin)
- [ ] Invite/create user form
- [ ] Role selector

### Exit Criteria
✅ Admin can add recruiter, change roles

---

## Module 14: Polish & Deploy (Week 6)

### Goals
- Production deployment
- Portfolio presentation ready

### Tasks
- [ ] Comprehensive seed script (full demo dataset)
- [ ] Error boundaries on all routes
- [ ] Loading skeletons everywhere
- [ ] Empty states with CTAs
- [ ] Accessibility pass (keyboard, contrast, labels)
- [ ] Lighthouse audit ≥ 90 performance, ≥ 90 accessibility
- [ ] Deploy backend to Render
- [ ] Deploy frontend to Vercel
- [ ] Environment variables configured
- [ ] README with architecture overview, screenshots, demo credentials
- [ ] Record 2-min demo video (optional but high impact)

### Exit Criteria
✅ Live URL works end-to-end  
✅ README impresses in 30 seconds  
✅ Demo login shows populated dashboard

---

## Enhancement Backlog (Post-MVP)

Priority order for after core MVP:

| Priority | Feature | Impact |
|----------|---------|--------|
| P1 | File upload (resume PDF) | High — real-world expectation |
| P1 | Email notifications (SendGrid/Resend) | Medium |
| P2 | Kanban board view for candidates | High visual impact |
| P2 | Export candidates to CSV | Practical |
| P2 | Advanced filters (date ranges) | UX improvement |
| P3 | WebSocket real-time notifications | Technical depth |
| P3 | Calendar integration (Google Cal) | Nice-to-have |
| P3 | LLM-powered match explanations | AI buzzword |
| P4 | Multi-language support (i18n) | Enterprise signal |
| P4 | E2E tests (Playwright) | Engineering maturity |

---

## Risk Register

| Risk | Mitigation |
|------|------------|
| Scope creep | Stick to this roadmap; backlog everything else |
| MongoDB aggregation complexity | Start with simple counts; refine pipelines later |
| Auth bugs blocking progress | Complete Module 2 fully before moving on |
| UI inconsistency | Build design system components first (Module 3) |
| Empty app during development | Run seed script after every module |
| Deployment issues | Deploy early (Week 4) to catch env issues |

---

## Portfolio Presentation Tips

When showcasing to recruiters:

1. **Lead with the dashboard screenshot** — first impression matters
2. **Walk through one complete flow:** Create job → Add candidate → Apply → Match score → Schedule interview
3. **Highlight architecture decisions** — "React Query for server state, Redux for auth, layered backend"
4. **Show the docs folder** — demonstrates planning ability
5. **Mention RBAC** — "Four roles with middleware-enforced permissions"
6. **Live demo URL** — always have a deployed version

---

## Recommended Git Workflow

```
main          ← production-ready
develop       ← integration branch
feature/*     ← one branch per module

Commit message format:
feat(candidates): add bulk stage update
fix(auth): refresh token rotation
docs: add API design for assessments
```

---

## What to Build Next (Immediate Action)

When you're ready to start coding, begin with **Module 1 + Module 2**:

```bash
# Day 1 checklist
1. Create backend/ with Express scaffold
2. Create frontend/ with Vite + ShadCN
3. Connect MongoDB Atlas
4. Implement health check
5. Implement register + login
6. Build login page
7. Verify end-to-end auth works
```

Say **"Let's start Module 1"** when ready, and we'll scaffold both apps together.
