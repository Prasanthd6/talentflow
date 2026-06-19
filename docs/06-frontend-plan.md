# TalentFlow AI — Frontend Implementation Plan

> React · TypeScript · Vite · ShadCN · Redux Toolkit · React Query

---

## 1. Phase Overview

| Phase | Focus | Duration |
|-------|-------|----------|
| F1 | Project scaffold + design system | Week 1 |
| F2 | Auth + app shell | Week 1–2 |
| F3 | Dashboard + charts | Week 2 |
| F4 | Candidates module | Week 3 |
| F5 | Jobs module | Week 3–4 |
| F6 | Assessments + interviews | Week 4 |
| F7 | Notifications + activity + settings | Week 5 |
| F8 | Polish, a11y, performance | Week 5–6 |

---

## 2. F1 — Project Scaffold

### Tasks

```bash
# Initialize
npm create vite@latest frontend -- --template react-ts
cd frontend
npx shadcn@latest init
npm install react-router-dom @reduxjs/toolkit react-redux
npm install @tanstack/react-query axios
npm install recharts lucide-react
npm install react-hook-form @hookform/resolvers zod
npm install -D tailwindcss @tailwindcss/forms
```

### Deliverables

- [ ] Vite + TypeScript configured
- [ ] Tailwind + ShadCN theme (light/dark CSS variables)
- [ ] Path aliases in `vite.config.ts` and `tsconfig`
- [ ] ESLint + Prettier configured
- [ ] Folder structure created (empty feature folders)
- [ ] `providers.tsx` with Redux + React Query + ThemeProvider
- [ ] Axios instance with interceptors stub

### Key Files to Create First

```
src/lib/axios.ts
src/lib/queryClient.ts
src/lib/utils.ts
src/store/index.ts
src/store/slices/authSlice.ts
src/store/slices/themeSlice.ts
src/app/providers.tsx
src/styles/globals.css
```

---

## 3. F2 — Authentication & App Shell

### Routes

```typescript
// Public routes
/login
/register
/forgot-password
/reset-password/:token

// Protected routes (wrapped in DashboardLayout)
/dashboard
/candidates
/candidates/:id
/jobs
/jobs/new
/jobs/:id
/assessments
/interviews
/settings
```

### Implementation Order

1. **Auth slice** — user, tokens, isAuthenticated, login/logout actions
2. **Axios interceptors** — attach Bearer token, handle 401 refresh
3. **ProtectedRoute** — redirect to `/login` if unauthenticated
4. **RoleGuard** — redirect or hide based on role
5. **Auth pages** — LoginForm with React Hook Form + Zod
6. **DashboardLayout** — Sidebar, TopNavbar, outlet for children
7. **Theme toggle** — persist in localStorage + Redux
8. **Lazy loading** — `React.lazy()` for all feature pages

### Custom Hooks

```typescript
// useAuth.ts — login, logout, register, current user
// usePermissions.ts — can('jobs:create'), hasRole('admin')
// useTheme.ts — toggle, resolved theme
```

### Redux vs React Query Boundary

| Data | Store |
|------|-------|
| User session, tokens | Redux `authSlice` |
| Theme preference | Redux `themeSlice` |
| Sidebar collapsed | Redux `uiSlice` |
| Jobs list, candidates | React Query |
| Dashboard stats | React Query |

---

## 4. F3 — Dashboard

### React Query Hooks

```typescript
// useDashboardStats()     → GET /dashboard/stats
// useHiringFunnel()       → GET /dashboard/funnel
// useDashboardMetrics()   → GET /dashboard/metrics
// useRecentActivity()     → GET /dashboard/recent-activity
```

### Components to Build

| Component | Library | Notes |
|-----------|---------|-------|
| `StatsGrid` | StatCard × 7 | Skeleton while loading |
| `HiringFunnelChart` | Recharts BarChart | Horizontal bars, gradient fill |
| `MetricsPanel` | Custom + mini line chart | 4 KPI cards |
| `RecentActivity` | ActivityFeed (compact) | Last 5 items |

### Chart Design Tips

- Use ShadCN chart colors from CSS variables
- Tooltip with formatted numbers
- ResponsiveContainer for fluid width
- Empty state when no data

---

## 5. F4 — Candidates Module

### State Strategy

```
URL search params: ?search=&stage=&status=&page=&sort=
React Query:       candidates list query key includes all filters
Local state:       selected rows for bulk actions
```

### DataTable Requirements

Build a **generic** `DataTable<T>` organism:

```typescript
interface DataTableProps<T> {
  columns: ColumnDef<T>[];
  data: T[];
  isLoading: boolean;
  pagination: PaginationState;
  onPaginationChange: (state: PaginationState) => void;
  sorting: SortingState;
  onSortingChange: (state: SortingState) => void;
  rowSelection?: RowSelectionState;
  onRowSelectionChange?: (state: RowSelectionState) => void;
}
```

Consider `@tanstack/react-table` — industry standard, pairs well with ShadCN.

### Candidate Detail Page

- Tab navigation (Overview, Skills, Resume, etc.)
- `useCandidate(id)` query
- `useCandidateTimeline(id)` query
- Optimistic updates on stage change via `useMutation` + `queryClient.invalidateQueries`

### Match Score Display

```typescript
// MatchScoreBar.tsx
// 80-100: green (Strong Fit)
// 60-79:  blue  (Moderate Fit)
// 40-59:  amber (Potential Fit)
// 0-39:   red   (Weak Fit)
```

---

## 6. F5 — Jobs Module

### Pages

- **JobsPage** — grid/list toggle, status tabs, search
- **CreateJobPage** — multi-step form OR single page form
- **JobDetailPage** — tabs: Overview, Candidates, Analytics

### Form Validation (Zod)

```typescript
const jobSchema = z.object({
  title: z.string().min(3).max(100),
  description: z.string().min(50),
  skills: z.array(z.object({ name: z.string(), required: z.boolean() })).min(1),
  experienceYears: z.object({ min: z.number(), max: z.number() }),
  salaryRange: z.object({ min: z.number(), max: z.number(), currency: z.string() }),
  location: z.object({ city: z.string().optional(), country: z.string(), remote: z.boolean() }),
});
```

### Job Status Actions

Use mutation hooks with toast feedback:

```typescript
usePublishJob(id)
useCloseJob(id)
useArchiveJob(id)
```

---

## 7. F6 — Assessments & Interviews

### Assessment Analytics Page

Four chart types with Recharts:

| Chart | Type | Data Key |
|-------|------|----------|
| Score Distribution | BarChart | `scoreDistribution[]` |
| Pass/Fail | PieChart | `passFailBreakdown[]` |
| Scores Over Time | LineChart | `scoresOverTime[]` |
| Completion Trend | AreaChart | derived from API |

### Interview Scheduler

- Date/time picker (ShadCN Calendar + time input)
- Interviewer multi-select
- Candidate + job context pre-filled from route

---

## 8. F7 — Notifications, Activity, Settings

### Notification Polling

```typescript
// useNotifications() — refetchInterval: 60000
// useUnreadCount() — for navbar badge
```

### Command Palette

Use `cmdk` (ShadCN Command component):

- Navigation commands
- Quick actions (create candidate, create job)
- Fuzzy search over recent entities

### Settings

- Tabbed layout within SettingsPage
- Profile form with avatar upload (Phase 2: actual file upload)
- Theme: light / dark / system radio group
- Notification toggles

---

## 9. F8 — Polish & Production Readiness

### Performance

- [ ] Route-based code splitting (verify bundle chunks in Vite build)
- [ ] Image optimization (WebP logos)
- [ ] React Query `staleTime` tuning per resource type
- [ ] Memoize expensive chart components

### Error Handling

- [ ] Global `ErrorBoundary` wrapping routes
- [ ] React Query global `onError` → toast
- [ ] 404 page for unknown routes
- [ ] Network offline indicator (optional)

### Accessibility

- [ ] axe-core audit in CI (optional)
- [ ] Keyboard navigation for command palette
- [ ] Screen reader labels on all icon buttons

### Testing (Portfolio Minimum)

- [ ] Vitest + React Testing Library for critical hooks
- [ ] Test `ProtectedRoute` redirect behavior
- [ ] Test `MatchScoreBar` color thresholds

---

## 10. ShadCN Components to Install

```bash
npx shadcn@latest add button input label card badge avatar
npx shadcn@latest add dropdown-menu dialog sheet tabs
npx shadcn@latest add table select checkbox command
npx shadcn@latest add toast sonner calendar popover
npx shadcn@latest add skeleton separator breadcrumb
npx shadcn@latest add form switch textarea progress
```

---

## 11. API Integration Pattern

Every feature follows this pattern:

```
types/candidate.types.ts     → TypeScript interfaces
features/candidates/api/     → axios functions
features/candidates/hooks/   → useQuery / useMutation wrappers
features/candidates/pages/   → consume hooks, render UI
```

Example:

```typescript
// candidatesApi.ts
export const getCandidates = (params: CandidateFilters) =>
  axios.get<ApiResponse<Candidate[]>>('/candidates', { params });

// useCandidates.ts
export const useCandidates = (filters: CandidateFilters) =>
  useQuery({
    queryKey: ['candidates', filters],
    queryFn: () => getCandidates(filters).then(r => r.data),
  });
```

---

## 12. Definition of Done (Frontend)

A feature is complete when:

- [ ] All CRUD operations work against real API
- [ ] Loading, empty, and error states handled
- [ ] Responsive on mobile, tablet, desktop
- [ ] Role-based UI elements hidden/disabled correctly
- [ ] Dark mode looks correct
- [ ] No TypeScript `any` without justification
- [ ] Route is lazy-loaded

---

## Next Document

→ [07-backend-plan.md](./07-backend-plan.md)
