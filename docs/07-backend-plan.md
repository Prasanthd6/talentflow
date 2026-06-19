# TalentFlow AI — Backend Implementation Plan

> Node.js · Express · TypeScript · MongoDB · Mongoose · JWT

---

## 1. Phase Overview

| Phase | Focus | Duration |
|-------|-------|----------|
| B1 | Project scaffold + DB connection | Week 1 |
| B2 | Auth system (JWT + RBAC) | Week 1–2 |
| B3 | Core models + repositories | Week 2 |
| B4 | Jobs + Candidates APIs | Week 2–3 |
| B5 | Dashboard + analytics aggregation | Week 3 |
| B6 | Assessments + Interviews | Week 3–4 |
| B7 | Notifications + Activity logs | Week 4 |
| B8 | Seed data + deployment | Week 5 |

---

## 2. B1 — Project Scaffold

### Initialize

```bash
mkdir backend && cd backend
npm init -y
npm install express mongoose jsonwebtoken bcryptjs cors helmet
npm install zod dotenv express-rate-limit
npm install -D typescript @types/node @types/express ts-node nodemon
npm install -D @types/jsonwebtoken @types/bcryptjs
npx tsc --init
```

### Entry Point Flow

```
server.ts
  → load env (validated by Zod)
  → connect MongoDB
  → import app.ts
  → listen on PORT

app.ts
  → helmet, cors, json parser
  → request logger
  → rate limiter (auth routes)
  → mount /api/v1 routes
  → 404 handler
  → global error handler
```

### Environment Validation

```typescript
// config/env.ts
const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']),
  PORT: z.string().transform(Number).default('5000'),
  MONGODB_URI: z.string().url(),
  JWT_SECRET: z.string().min(32),
  JWT_REFRESH_SECRET: z.string().min(32),
  JWT_EXPIRES_IN: z.string().default('15m'),
  JWT_REFRESH_EXPIRES_IN: z.string().default('7d'),
  CORS_ORIGIN: z.string(),
});
```

---

## 3. B2 — Authentication System

### Implementation Order

1. User + Organization models
2. Password hashing utility (bcrypt)
3. Token utilities (sign access, sign refresh, verify)
4. Auth repository (findByEmail, saveRefreshToken)
5. Auth service (register, login, refresh, logout)
6. Auth middleware (extract JWT, attach user to req)
7. Authorize middleware (role check)
8. Auth routes + controller + validators

### Register Flow (Creates Org + Admin)

```
1. Validate input
2. Check email not taken in any org (or allow multi-org later)
3. Create Organization document
4. Hash password
5. Create User with role: 'admin'
6. Generate tokens
7. Log activity: 'user.registered'
8. Return user + org + tokens
```

### Refresh Token Strategy

**Option A (Recommended for portfolio):** Store hashed refresh token on User document.

```
POST /auth/refresh
  → verify refresh JWT
  → compare hash in DB
  → issue new access + refresh (rotation)
  → update hash in DB
```

### Middleware Chain Example

```typescript
router.post('/candidates',
  authenticate,
  authorize(['admin', 'recruiter']),
  validate(createCandidateSchema),
  candidateController.create
);
```

---

## 4. B3 — Models & Repository Layer

### Base Repository Pattern

```typescript
// repositories/base.repository.ts
export class BaseRepository<T> {
  constructor(protected model: Model<T>) {}

  async findById(id: string, orgId: string): Promise<T | null> {
    return this.model.findOne({ _id: id, organizationId: orgId, isDeleted: { $ne: true } });
  }

  async findPaginated(filter: object, options: PaginationOptions) {
    const { page, limit, sort } = options;
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.model.find(filter).sort(sort).skip(skip).limit(limit),
      this.model.countDocuments(filter),
    ]);
    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async softDelete(id: string, orgId: string) {
    return this.model.findOneAndUpdate(
      { _id: id, organizationId: orgId },
      { isDeleted: true, deletedAt: new Date() }
    );
  }
}
```

### Tenant Scoping Rule

**Every repository method** receives `organizationId` from `req.user.organizationId`. Never query without it.

---

## 5. B4 — Jobs & Candidates APIs

### Candidate Service Highlights

```typescript
// candidate.service.ts

async create(orgId, userId, data) {
  const candidate = await candidateRepo.create({ ...data, organizationId: orgId, createdBy: userId });
  await activityLogService.log(orgId, userId, 'candidate.created', 'candidate', candidate._id);
  return candidate;
}

async applyToJob(orgId, candidateId, jobId) {
  const [candidate, job] = await Promise.all([...]);
  const match = matchScoreService.calculate(candidate.skills, job.skills);
  await candidateRepo.addApplication(candidateId, { jobId, ...match });
  await jobRepo.incrementApplicantCount(jobId);
  await notificationService.notifyJobStakeholders(orgId, jobId, 'candidate_applied', candidate);
  return match;
}

async updateStage(orgId, userId, candidateId, jobId, newStage, note?) {
  // Validate stage transition
  // Push to stageHistory
  // Log activity
  // Trigger notification if applicable
}
```

### Search & Filter Implementation

```typescript
// Build MongoDB query from query params
function buildCandidateFilter(orgId: string, query: CandidateQuery) {
  const filter: any = { organizationId: orgId, isDeleted: { $ne: true } };

  if (query.search) {
    filter.$text = { $search: query.search };
  }
  if (query.stage) {
    filter['applications.currentStage'] = query.stage;
  }
  if (query.jobId) {
    filter['applications.jobId'] = query.jobId;
  }
  if (query.minMatchScore) {
    filter['applications.matchScore'] = { $gte: query.minMatchScore };
  }
  return filter;
}
```

### Bulk Actions

```typescript
POST /candidates/bulk-action
{
  "candidateIds": ["id1", "id2"],
  "action": "update_stage",
  "payload": { "stage": "screened", "jobId": "..." }
}
```

Use `updateMany` with `{ _id: { $in: ids }, organizationId }` filter.

---

## 6. B5 — Dashboard Analytics

### Aggregation Pipelines

Dashboard stats should use **MongoDB aggregation**, not multiple count queries:

```typescript
// dashboard.service.ts — getFunnel(orgId)
async getFunnel(organizationId: string) {
  return Candidate.aggregate([
    { $match: { organizationId: new ObjectId(organizationId), isDeleted: { $ne: true } } },
    { $unwind: '$applications' },
    { $group: { _id: '$applications.currentStage', count: { $sum: 1 } } },
    { $sort: { /* custom stage order */ } },
  ]);
}
```

### Metrics Calculations

| Metric | Formula |
|--------|---------|
| Conversion Rate | (hired / total applicants) × 100 |
| Time to Hire | avg(days from appliedAt to joined stage) |
| Time to Fill | avg(days from job.publishedAt to first joined) |
| Offer Acceptance | (offers accepted / offers sent) × 100 |

Cache dashboard stats for 5 minutes in memory (simple object cache) — optional optimization.

---

## 7. B6 — Match Score Service

```typescript
// services/matchScore.service.ts

interface MatchResult {
  matchScore: number;
  matchedSkills: string[];
  skillGap: string[];
  recommendation: 'Strong Fit' | 'Moderate Fit' | 'Potential Fit' | 'Weak Fit';
}

calculate(candidateSkills: string[], jobSkills: JobSkill[]): MatchResult {
  const required = jobSkills.filter(s => s.required).map(s => s.name.toLowerCase());
  const allJobSkills = jobSkills.map(s => s.name.toLowerCase());
  const normalizedCandidate = candidateSkills.map(s => s.toLowerCase());

  const matched = required.filter(skill =>
    normalizedCandidate.some(cs => cs.includes(skill) || skill.includes(cs))
  );

  const score = required.length === 0
    ? 100
    : Math.round((matched.length / required.length) * 100);

  const skillGap = required.filter(skill => !matched.includes(skill));

  return {
    matchScore: score,
    matchedSkills: matched,
    skillGap,
    recommendation: this.getRecommendation(score),
  };
}
```

---

## 8. B7 — Notifications & Activity Logs

### Notification Service

Triggered by domain events in other services:

```typescript
// Never call Notification model directly from controllers
notificationService.create({
  organizationId,
  userId: recipientId,
  type: 'interview_scheduled',
  title: 'Interview Scheduled',
  message: `Interview with ${candidateName} on ${date}`,
  entityType: 'interview',
  entityId: interviewId,
});
```

### Activity Log Service

```typescript
async log(orgId, userId, action, entityType, entityId, metadata = {}) {
  return ActivityLog.create({
    organizationId: orgId,
    userId,
    action,
    entityType,
    entityId,
    metadata,
    ipAddress: req.ip,       // pass from controller
    userAgent: req.headers['user-agent'],
  });
}
```

**Append-only.** No update or delete endpoints for activity logs.

---

## 9. B8 — Seed Script & Deployment

### Seed Script (`scripts/seed.ts`)

```typescript
// Creates:
// - 1 organization ("Demo Corp")
// - 4 users (admin, recruiter, hiring_manager, viewer)
// - 10 jobs, 50 candidates, 30 assessments, 20 interviews
// - 100 activity logs, 15 notifications
//
// Password for all demo users: Demo@123456
```

Run: `npm run seed`

### Render Deployment

```
Build Command:  npm install && npm run build
Start Command:  npm start
Environment:    Node 20
Health Check:   GET /api/v1/health
```

### Health Check Endpoint

```typescript
GET /api/v1/health
→ { status: 'ok', timestamp, db: 'connected' }
```

---

## 10. Error Handling Pattern

```typescript
// utils/ApiError.ts
export class ApiError extends Error {
  constructor(
    public statusCode: number,
    public code: string,
    message: string,
    public details?: any
  ) {
    super(message);
  }
}

// middlewares/errorHandler.middleware.ts
export const errorHandler = (err, req, res, next) => {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      success: false,
      data: null,
      error: { code: err.code, message: err.message, details: err.details },
    });
  }
  logger.error(err);
  return res.status(500).json({
    success: false,
    error: { code: 'INTERNAL_ERROR', message: 'Something went wrong' },
  });
};

// utils/asyncHandler.ts — wraps controllers
export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);
```

---

## 11. Validation Pattern

```typescript
// validators/candidate.validator.ts
export const createCandidateSchema = z.object({
  body: z.object({
    firstName: z.string().min(1).max(50),
    lastName: z.string().min(1).max(50),
    email: z.string().email(),
    experienceYears: z.number().min(0).max(50),
    skills: z.array(z.string()).min(1),
  }),
});

// middlewares/validate.middleware.ts
export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse({ body: req.body, query: req.query, params: req.params });
  if (!result.success) {
    throw new ApiError(400, 'VALIDATION_ERROR', 'Invalid input', result.error.flatten());
  }
  next();
};
```

---

## 12. Logging

```typescript
// utils/logger.ts — use pino or winston
logger.info({ orgId, userId, action: 'candidate.created', candidateId });
logger.error({ err, reqId }, 'Unhandled error');
```

In production: JSON format for Render log aggregation.

---

## 13. Security Checklist

- [ ] Helmet enabled
- [ ] CORS restricted to frontend origin
- [ ] Rate limit on `/auth/*`
- [ ] Passwords never returned in API responses
- [ ] JWT secrets ≥ 32 chars, stored in env
- [ ] Input validation on every POST/PUT/PATCH
- [ ] ObjectId validation on route params
- [ ] No stack traces in production error responses

---

## 14. Definition of Done (Backend)

An endpoint is complete when:

- [ ] Validator schema defined
- [ ] RBAC middleware applied
- [ ] Service logic with tenant scoping
- [ ] Activity log entry on mutations
- [ ] Consistent ApiResponse envelope
- [ ] Tested manually via Thunder Client / Postman
- [ ] Documented in API design doc if changed

---

## Next Document

→ [08-development-roadmap.md](./08-development-roadmap.md)
