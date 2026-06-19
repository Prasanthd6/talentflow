# TalentFlow AI — Folder Structure

> Monorepo layout: `frontend/` + `backend/` + `docs/`

---

## 1. Repository Root

```
recruitment_Platform/
├── frontend/                 # React SPA (Vercel)
├── backend/                  # Express API (Render)
├── docs/                     # Architecture & planning
├── .gitignore
├── README.md
└── docker-compose.yml        # Optional: local MongoDB
```

---

## 2. Frontend Structure

```
frontend/
├── public/
│   ├── favicon.ico
│   └── robots.txt
├── src/
│   ├── app/                          # App shell & providers
│   │   ├── App.tsx
│   │   ├── providers.tsx             # Redux, React Query, Theme
│   │   └── router.tsx                # Route definitions + lazy imports
│   │
│   ├── assets/                       # Static images, icons
│   │   └── logo.svg
│   │
│   ├── components/                   # Atomic Design hierarchy
│   │   ├── ui/                       # ShadCN primitives (Button, Input, etc.)
│   │   ├── atoms/                    # Smallest reusable pieces
│   │   │   ├── Avatar.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── MatchScoreBar.tsx
│   │   │   └── StatusDot.tsx
│   │   ├── molecules/                # Composed atoms
│   │   │   ├── SearchInput.tsx
│   │   │   ├── StatCard.tsx
│   │   │   ├── CandidateRow.tsx
│   │   │   ├── NotificationItem.tsx
│   │   │   └── BreadcrumbNav.tsx
│   │   ├── organisms/                # Complex UI sections
│   │   │   ├── Sidebar.tsx
│   │   │   ├── TopNavbar.tsx
│   │   │   ├── CommandPalette.tsx
│   │   │   ├── DataTable.tsx
│   │   │   ├── HiringFunnelChart.tsx
│   │   │   ├── CandidateTimeline.tsx
│   │   │   └── FilterPanel.tsx
│   │   ├── templates/                # Page layouts
│   │   │   ├── DashboardLayout.tsx
│   │   │   ├── AuthLayout.tsx
│   │   │   └── SettingsLayout.tsx
│   │   └── shared/                   # Cross-cutting components
│   │       ├── ErrorBoundary.tsx
│   │       ├── LoadingSpinner.tsx
│   │       ├── EmptyState.tsx
│   │       ├── PageHeader.tsx
│   │       └── ProtectedRoute.tsx
│   │
│   ├── features/                     # Feature modules (domain-driven)
│   │   ├── auth/
│   │   │   ├── components/
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   ├── RegisterForm.tsx
│   │   │   │   └── ForgotPasswordForm.tsx
│   │   │   ├── hooks/
│   │   │   │   └── useAuth.ts
│   │   │   ├── pages/
│   │   │   │   ├── LoginPage.tsx
│   │   │   │   ├── RegisterPage.tsx
│   │   │   │   ├── ForgotPasswordPage.tsx
│   │   │   │   └── ResetPasswordPage.tsx
│   │   │   ├── api/
│   │   │   │   └── authApi.ts
│   │   │   └── types/
│   │   │       └── auth.types.ts
│   │   │
│   │   ├── dashboard/
│   │   │   ├── components/
│   │   │   │   ├── StatsGrid.tsx
│   │   │   │   ├── MetricsPanel.tsx
│   │   │   │   └── RecentActivity.tsx
│   │   │   ├── hooks/
│   │   │   │   └── useDashboard.ts
│   │   │   ├── pages/
│   │   │   │   └── DashboardPage.tsx
│   │   │   └── api/
│   │   │       └── dashboardApi.ts
│   │   │
│   │   ├── candidates/
│   │   │   ├── components/
│   │   │   │   ├── CandidateTable.tsx
│   │   │   │   ├── CandidateFilters.tsx
│   │   │   │   ├── CandidateProfile.tsx
│   │   │   │   ├── CandidateForm.tsx
│   │   │   │   └── BulkActionBar.tsx
│   │   │   ├── hooks/
│   │   │   │   ├── useCandidates.ts
│   │   │   │   └── useCandidateFilters.ts
│   │   │   ├── pages/
│   │   │   │   ├── CandidatesPage.tsx
│   │   │   │   └── CandidateDetailPage.tsx
│   │   │   └── api/
│   │   │       └── candidatesApi.ts
│   │   │
│   │   ├── jobs/
│   │   │   ├── components/
│   │   │   │   ├── JobCard.tsx
│   │   │   │   ├── JobForm.tsx
│   │   │   │   ├── JobAnalytics.tsx
│   │   │   │   └── JobStatusBadge.tsx
│   │   │   ├── pages/
│   │   │   │   ├── JobsPage.tsx
│   │   │   │   ├── JobDetailPage.tsx
│   │   │   │   └── CreateJobPage.tsx
│   │   │   └── api/
│   │   │       └── jobsApi.ts
│   │   │
│   │   ├── assessments/
│   │   │   ├── components/
│   │   │   │   ├── AssessmentCharts.tsx
│   │   │   │   └── AssessmentMetrics.tsx
│   │   │   ├── pages/
│   │   │   │   └── AssessmentsPage.tsx
│   │   │   └── api/
│   │   │       └── assessmentsApi.ts
│   │   │
│   │   ├── interviews/
│   │   │   ├── components/
│   │   │   │   └── InterviewScheduler.tsx
│   │   │   ├── pages/
│   │   │   │   └── InterviewsPage.tsx
│   │   │   └── api/
│   │   │       └── interviewsApi.ts
│   │   │
│   │   ├── notifications/
│   │   │   ├── components/
│   │   │   │   └── NotificationDropdown.tsx
│   │   │   ├── hooks/
│   │   │   │   └── useNotifications.ts
│   │   │   └── api/
│   │   │       └── notificationsApi.ts
│   │   │
│   │   ├── activity/
│   │   │   ├── components/
│   │   │   │   └── ActivityFeed.tsx
│   │   │   └── api/
│   │   │       └── activityApi.ts
│   │   │
│   │   └── settings/
│   │       ├── components/
│   │       │   ├── ProfileSettings.tsx
│   │       │   ├── OrganizationSettings.tsx
│   │       │   ├── ThemeSettings.tsx
│   │       │   └── NotificationSettings.tsx
│   │       ├── pages/
│   │       │   └── SettingsPage.tsx
│   │       └── api/
│   │           └── settingsApi.ts
│   │
│   ├── hooks/                        # Global custom hooks
│   │   ├── useDebounce.ts
│   │   ├── useMediaQuery.ts
│   │   ├── useTheme.ts
│   │   ├── usePermissions.ts
│   │   └── useCommandPalette.ts
│   │
│   ├── lib/                          # Utilities & config
│   │   ├── axios.ts                  # Axios instance + interceptors
│   │   ├── queryClient.ts            # React Query config
│   │   ├── utils.ts                  # cn(), formatters
│   │   └── constants.ts
│   │
│   ├── store/                        # Redux Toolkit
│   │   ├── index.ts
│   │   ├── hooks.ts                  # useAppDispatch, useAppSelector
│   │   └── slices/
│   │       ├── authSlice.ts
│   │       ├── themeSlice.ts
│   │       └── uiSlice.ts            # sidebar collapsed, command palette
│   │
│   ├── types/                        # Shared TypeScript types
│   │   ├── api.types.ts
│   │   ├── user.types.ts
│   │   ├── candidate.types.ts
│   │   └── job.types.ts
│   │
│   ├── styles/
│   │   └── globals.css               # Tailwind directives + CSS variables
│   │
│   └── main.tsx                      # Entry point
│
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── vite.config.ts
├── tailwind.config.ts
├── postcss.config.js
├── components.json                   # ShadCN config
└── .env.example
```

### Frontend Naming Conventions

| Item | Convention | Example |
|------|------------|---------|
| Components | PascalCase | `CandidateTable.tsx` |
| Hooks | camelCase, `use` prefix | `useCandidates.ts` |
| API modules | camelCase + `Api` suffix | `candidatesApi.ts` |
| Types | PascalCase + `.types.ts` | `candidate.types.ts` |
| Pages | PascalCase + `Page` suffix | `CandidatesPage.tsx` |

---

## 3. Backend Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── database.ts               # MongoDB connection
│   │   ├── env.ts                    # Validated env vars (Zod)
│   │   └── cors.ts
│   │
│   ├── models/                       # Mongoose schemas
│   │   ├── Organization.model.ts
│   │   ├── User.model.ts
│   │   ├── Job.model.ts
│   │   ├── Candidate.model.ts
│   │   ├── Assessment.model.ts
│   │   ├── Interview.model.ts
│   │   ├── Notification.model.ts
│   │   └── ActivityLog.model.ts
│   │
│   ├── repositories/                 # Data access layer
│   │   ├── base.repository.ts        # Generic CRUD helpers
│   │   ├── user.repository.ts
│   │   ├── job.repository.ts
│   │   ├── candidate.repository.ts
│   │   ├── assessment.repository.ts
│   │   ├── interview.repository.ts
│   │   ├── notification.repository.ts
│   │   └── activityLog.repository.ts
│   │
│   ├── services/                     # Business logic
│   │   ├── auth.service.ts
│   │   ├── dashboard.service.ts
│   │   ├── candidate.service.ts
│   │   ├── job.service.ts
│   │   ├── assessment.service.ts
│   │   ├── interview.service.ts
│   │   ├── notification.service.ts
│   │   ├── activityLog.service.ts
│   │   ├── matchScore.service.ts
│   │   └── email.service.ts          # Mock in dev
│   │
│   ├── controllers/                  # HTTP request handlers
│   │   ├── auth.controller.ts
│   │   ├── dashboard.controller.ts
│   │   ├── candidate.controller.ts
│   │   ├── job.controller.ts
│   │   ├── assessment.controller.ts
│   │   ├── interview.controller.ts
│   │   ├── notification.controller.ts
│   │   ├── activity.controller.ts
│   │   ├── settings.controller.ts
│   │   └── user.controller.ts
│   │
│   ├── routes/                       # Express routers
│   │   ├── index.ts                  # Mount all routes
│   │   ├── auth.routes.ts
│   │   ├── dashboard.routes.ts
│   │   ├── candidate.routes.ts
│   │   ├── job.routes.ts
│   │   ├── assessment.routes.ts
│   │   ├── interview.routes.ts
│   │   ├── notification.routes.ts
│   │   ├── activity.routes.ts
│   │   ├── settings.routes.ts
│   │   └── user.routes.ts
│   │
│   ├── middlewares/
│   │   ├── authenticate.middleware.ts
│   │   ├── authorize.middleware.ts
│   │   ├── validate.middleware.ts
│   │   ├── errorHandler.middleware.ts
│   │   ├── rateLimiter.middleware.ts
│   │   └── requestLogger.middleware.ts
│   │
│   ├── validators/                   # Zod/Joi schemas
│   │   ├── auth.validator.ts
│   │   ├── candidate.validator.ts
│   │   ├── job.validator.ts
│   │   └── common.validator.ts       # pagination, id params
│   │
│   ├── utils/
│   │   ├── ApiError.ts
│   │   ├── ApiResponse.ts
│   │   ├── asyncHandler.ts
│   │   ├── logger.ts
│   │   ├── pagination.ts
│   │   └── tokenUtils.ts
│   │
│   ├── types/
│   │   ├── express.d.ts              # Extend Request with user
│   │   └── enums.ts
│   │
│   ├── scripts/
│   │   ├── seed.ts                   # Demo data seeder
│   │   └── migrations/
│   │
│   ├── app.ts                        # Express app setup
│   └── server.ts                     # Entry point
│
├── package.json
├── tsconfig.json
├── nodemon.json
└── .env.example
```

---

## 4. Import Path Aliases

### Frontend (`vite.config.ts`)

```typescript
resolve: {
  alias: {
    '@': path.resolve(__dirname, './src'),
    '@components': path.resolve(__dirname, './src/components'),
    '@features': path.resolve(__dirname, './src/features'),
    '@hooks': path.resolve(__dirname, './src/hooks'),
    '@lib': path.resolve(__dirname, './src/lib'),
    '@store': path.resolve(__dirname, './src/store'),
    '@types': path.resolve(__dirname, './src/types'),
  }
}
```

### Backend (`tsconfig.json`)

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

---

## 5. What Goes Where — Decision Guide

| Question | Answer |
|----------|--------|
| Is it a ShadCN primitive? | `components/ui/` |
| Used in 2+ features? | `components/atoms/` or `molecules/` |
| Specific to one domain? | `features/<domain>/components/` |
| Fetches server data? | `features/<domain>/api/` + React Query hook |
| Global UI state? | Redux slice in `store/slices/` |
| Business logic? | Backend `services/` only |
| Database query? | Backend `repositories/` only |

---

## Next Document

→ [05-ui-wireframes.md](./05-ui-wireframes.md)
