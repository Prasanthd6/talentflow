# TalentFlow AI — API Design

> RESTful API · JSON · JWT Bearer Auth · Versioned (`/api/v1`)

---

## 1. Conventions

### Base URL

```
Development: http://localhost:5000/api/v1
Production:  https://api.talentflow-ai.com/api/v1
```

### Standard Headers

```
Authorization: Bearer <accessToken>
Content-Type: application/json
X-Request-Id: <uuid>          // optional, for tracing
```

### Response Envelope

```json
// Success
{
  "success": true,
  "data": { ... },
  "error": null,
  "meta": { "page": 1, "limit": 20, "total": 156, "totalPages": 8 }
}

// Error
{
  "success": false,
  "data": null,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input",
    "details": [{ "field": "email", "message": "Invalid email format" }]
  }
}
```

### HTTP Status Codes

| Code | Usage |
|------|-------|
| 200 | Success (GET, PUT, PATCH) |
| 201 | Created (POST) |
| 204 | No Content (DELETE) |
| 400 | Validation error |
| 401 | Unauthorized (missing/invalid token) |
| 403 | Forbidden (insufficient role) |
| 404 | Resource not found |
| 409 | Conflict (duplicate email, etc.) |
| 429 | Rate limited |
| 500 | Internal server error |

### Pagination Query Params

```
?page=1&limit=20&sort=-createdAt&search=john&status=active&stage=interview
```

### Filter Operators (advanced, Phase 2)

```
?experienceYears[gte]=3&matchScore[gte]=70
```

---

## 2. Authentication Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/register` | Public | Register org + admin user |
| POST | `/auth/login` | Public | Login, returns tokens |
| POST | `/auth/logout` | Required | Invalidate refresh token |
| POST | `/auth/refresh` | Refresh Token | Get new access token |
| POST | `/auth/forgot-password` | Public | Send reset email (mock in dev) |
| POST | `/auth/reset-password` | Public | Reset with token |
| GET | `/auth/me` | Required | Current user profile |

### POST `/auth/register`

```json
// Request
{
  "organizationName": "Acme Corp",
  "firstName": "Jane",
  "lastName": "Recruiter",
  "email": "jane@acme.com",
  "password": "SecurePass123!"
}

// Response 201
{
  "success": true,
  "data": {
    "user": { "id", "email", "firstName", "lastName", "role": "admin" },
    "organization": { "id", "name", "slug" },
    "tokens": { "accessToken", "refreshToken" }
  }
}
```

### POST `/auth/login`

```json
// Request
{ "email": "jane@acme.com", "password": "SecurePass123!" }

// Response 200
{
  "success": true,
  "data": {
    "user": { ... },
    "tokens": { "accessToken", "refreshToken" }
  }
}
```

---

## 3. Dashboard Endpoints

| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/dashboard/stats` | All | Summary card metrics |
| GET | `/dashboard/funnel` | All | Hiring funnel data |
| GET | `/dashboard/metrics` | All | KPIs (conversion, time-to-hire) |
| GET | `/dashboard/recent-activity` | All | Latest 10 activity items |

### GET `/dashboard/stats`

```json
{
  "success": true,
  "data": {
    "totalJobs": 24,
    "activeJobs": 12,
    "totalCandidates": 342,
    "interviewsThisWeek": 18,
    "assessmentsPending": 7,
    "offersSent": 5,
    "offersAccepted": 3
  }
}
```

### GET `/dashboard/funnel`

```json
{
  "success": true,
  "data": {
    "stages": [
      { "name": "Applied", "count": 342, "conversionRate": 100 },
      { "name": "Screened", "count": 210, "conversionRate": 61.4 },
      { "name": "Assessment", "count": 98, "conversionRate": 46.7 },
      { "name": "Interview", "count": 45, "conversionRate": 45.9 },
      { "name": "Offer", "count": 12, "conversionRate": 26.7 },
      { "name": "Joined", "count": 8, "conversionRate": 66.7 }
    ]
  }
}
```

### GET `/dashboard/metrics`

```json
{
  "success": true,
  "data": {
    "conversionRate": 2.3,
    "timeToHire": 28,
    "timeToFill": 35,
    "offerAcceptanceRate": 66.7
  }
}
```

---

## 4. Candidate Endpoints

| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/candidates` | All | List with search/filter/pagination |
| GET | `/candidates/:id` | All | Single candidate with full profile |
| POST | `/candidates` | Admin, Recruiter | Create candidate |
| PUT | `/candidates/:id` | Admin, Recruiter | Update candidate |
| DELETE | `/candidates/:id` | Admin, Recruiter | Soft delete |
| PATCH | `/candidates/:id/stage` | Admin, Recruiter, HM | Move pipeline stage |
| POST | `/candidates/bulk-action` | Admin, Recruiter | Bulk stage change / delete |
| GET | `/candidates/:id/timeline` | All | Stage history + activity |
| POST | `/candidates/:id/notes` | Admin, Recruiter, HM | Add note |
| POST | `/candidates/:id/apply/:jobId` | Admin, Recruiter | Apply to job + compute match |

### GET `/candidates` Query Params

```
?search=react developer
&stage=interview
&status=active
&jobId=64abc...
&minMatchScore=70
&skills=react,typescript
&page=1&limit=20
&sort=-matchScore
```

### POST `/candidates/:id/apply/:jobId` Response

```json
{
  "success": true,
  "data": {
    "matchScore": 85,
    "matchedSkills": ["React", "TypeScript", "Node.js"],
    "skillGap": ["GraphQL"],
    "recommendation": "Strong Fit"
  }
}
```

---

## 5. Job Endpoints

| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/jobs` | All | List jobs |
| GET | `/jobs/:id` | All | Job detail |
| POST | `/jobs` | Admin, Recruiter | Create job |
| PUT | `/jobs/:id` | Admin, Recruiter | Update job |
| DELETE | `/jobs/:id` | Admin, Recruiter | Soft delete |
| PATCH | `/jobs/:id/publish` | Admin, Recruiter | Publish draft |
| PATCH | `/jobs/:id/close` | Admin, Recruiter | Close job |
| PATCH | `/jobs/:id/archive` | Admin, Recruiter | Archive job |
| GET | `/jobs/:id/analytics` | All | Job-specific funnel & metrics |
| GET | `/jobs/:id/candidates` | All | Candidates applied to this job |

---

## 6. Assessment Endpoints

| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/assessments` | All | List assessments |
| GET | `/assessments/:id` | All | Assessment detail |
| POST | `/assessments` | Admin, Recruiter | Assign assessment |
| PUT | `/assessments/:id` | Admin, Recruiter | Update assessment |
| PATCH | `/assessments/:id/submit` | Admin, Recruiter | Submit answers (simulated) |
| GET | `/assessments/analytics` | All | Aggregate metrics + chart data |

### GET `/assessments/analytics`

```json
{
  "success": true,
  "data": {
    "completionRate": 78.5,
    "averageScore": 72.3,
    "highestScore": 98,
    "lowestScore": 34,
    "passRate": 65.2,
    "scoreDistribution": [
      { "range": "0-20", "count": 2 },
      { "range": "21-40", "count": 5 }
    ],
    "scoresOverTime": [
      { "date": "2026-06-01", "avgScore": 68 },
      { "date": "2026-06-02", "avgScore": 74 }
    ],
    "passFailBreakdown": [
      { "name": "Passed", "value": 65 },
      { "name": "Failed", "value": 35 }
    ]
  }
}
```

---

## 7. Interview Endpoints

| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/interviews` | All | List interviews |
| GET | `/interviews/:id` | All | Interview detail |
| POST | `/interviews` | Admin, Recruiter, HM | Schedule interview |
| PUT | `/interviews/:id` | Admin, Recruiter, HM | Update interview |
| PATCH | `/interviews/:id/cancel` | Admin, Recruiter, HM | Cancel interview |
| POST | `/interviews/:id/feedback` | Admin, Recruiter, HM | Submit feedback |

---

## 8. Notification Endpoints

| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/notifications` | Required | List user notifications |
| GET | `/notifications/unread-count` | Required | Badge count |
| PATCH | `/notifications/:id/read` | Required | Mark one read |
| PATCH | `/notifications/read-all` | Required | Mark all read |

---

## 9. Activity Endpoints

| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/activity` | All | Paginated activity feed |
| GET | `/activity/:entityType/:entityId` | All | Entity-specific timeline |

---

## 10. Settings Endpoints

| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/settings/profile` | Required | User profile |
| PUT | `/settings/profile` | Required | Update profile |
| PUT | `/settings/password` | Required | Change password |
| GET | `/settings/organization` | Admin | Org settings |
| PUT | `/settings/organization` | Admin | Update org |
| GET | `/settings/notifications` | Required | Notification prefs |
| PUT | `/settings/notifications` | Required | Update prefs |

---

## 11. User Management (Admin)

| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/users` | Admin | List org users |
| POST | `/users` | Admin | Invite/create user |
| PUT | `/users/:id` | Admin | Update user role/status |
| DELETE | `/users/:id` | Admin | Deactivate user |

---

## 12. Match Score Endpoint

| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/match-score/:candidateId/:jobId` | All | Compute match on demand |
| POST | `/match-score/bulk` | Admin, Recruiter | Match multiple candidates to a job |

---

## 13. API Versioning Strategy

- All routes prefixed with `/api/v1`
- Breaking changes → `/api/v2`
- Deprecation header: `Sunset: Sat, 01 Jan 2028 00:00:00 GMT`

---

## 14. Rate Limiting

| Route Group | Limit |
|-------------|-------|
| Auth (login, register) | 10 req / 15 min per IP |
| General API | 100 req / min per user |
| Bulk operations | 5 req / min per user |

---

## Next Document

→ [04-folder-structure.md](./04-folder-structure.md)
