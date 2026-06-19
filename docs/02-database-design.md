# TalentFlow AI — Database Design

> MongoDB Atlas · Mongoose ODM · Multi-tenant by Organization

---

## 1. Design Principles

1. **Tenant isolation** — Every collection (except system-level) includes `organizationId`
2. **Embed vs reference** — Embed small, rarely-queried-alone data; reference large/shared entities
3. **Audit trail** — `createdAt`, `updatedAt`, `createdBy` on all mutable documents
4. **Soft deletes** — Use `isDeleted` + `deletedAt` for recoverable deletes
5. **Index everything you filter/sort on**

---

## 2. Entity Relationship Overview

```
Organization ──1:N──► User
Organization ──1:N──► Job
Organization ──1:N──► Candidate
Job          ──1:N──► Application (embedded in Candidate or separate)
Candidate    ──1:N──► Assessment
Candidate    ──1:N──► Interview
User         ──1:N──► Notification
Organization ──1:N──► ActivityLog
```

---

## 3. Collection Schemas

### 3.1 Organizations

```javascript
{
  _id: ObjectId,
  name: String,              // "Acme Corp"
  slug: String,              // "acme-corp" (unique)
  logo: String?,             // URL
  industry: String?,
  size: String?,             // "1-50", "51-200", etc.
  settings: {
    timezone: String,        // "America/New_York"
    defaultCurrency: String, // "USD"
    hiringStages: [String],  // customizable pipeline stages
  },
  subscription: {
    plan: String,            // "free" | "pro" | "enterprise"
    status: String,
    expiresAt: Date?,
  },
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date,
}
```

**Indexes:** `{ slug: 1 }` unique

---

### 3.2 Users

```javascript
{
  _id: ObjectId,
  organizationId: ObjectId,  // ref: Organization
  email: String,             // unique per org
  passwordHash: String,
  firstName: String,
  lastName: String,
  avatar: String?,
  role: String,              // "admin" | "recruiter" | "hiring_manager" | "viewer"
  department: String?,
  phone: String?,
  isActive: Boolean,
  isEmailVerified: Boolean,
  lastLoginAt: Date?,
  refreshTokenHash: String?, // for token rotation
  passwordResetToken: String?,
  passwordResetExpires: Date?,
  preferences: {
    theme: String,           // "light" | "dark" | "system"
    emailNotifications: Boolean,
    pushNotifications: Boolean,
  },
  createdAt: Date,
  updatedAt: Date,
}
```

**Indexes:**
- `{ organizationId: 1, email: 1 }` unique compound
- `{ organizationId: 1, role: 1 }`

---

### 3.3 Jobs

```javascript
{
  _id: ObjectId,
  organizationId: ObjectId,
  title: String,
  description: String,       // rich text / markdown
  department: String?,
  employmentType: String,    // "full_time" | "part_time" | "contract" | "internship"
  experienceLevel: String,   // "entry" | "mid" | "senior" | "lead"
  experienceYears: { min: Number, max: Number },
  skills: [{
    name: String,
    required: Boolean,       // required vs nice-to-have
  }],
  salaryRange: {
    min: Number,
    max: Number,
    currency: String,
    period: String,          // "yearly" | "hourly"
  },
  location: {
    city: String?,
    state: String?,
    country: String,
    remote: Boolean,         // remote-friendly flag
  },
  status: String,            // "draft" | "published" | "closed" | "archived"
  hiringManagerId: ObjectId?, // ref: User
  recruiterId: ObjectId?,     // ref: User
  applicantCount: Number,     // denormalized counter
  publishedAt: Date?,
  closedAt: Date?,
  createdBy: ObjectId,
  isDeleted: Boolean,
  deletedAt: Date?,
  createdAt: Date,
  updatedAt: Date,
}
```

**Indexes:**
- `{ organizationId: 1, status: 1 }`
- `{ organizationId: 1, title: "text", description: "text" }`
- `{ organizationId: 1, "skills.name": 1 }`

---

### 3.4 Candidates

```javascript
{
  _id: ObjectId,
  organizationId: ObjectId,
  firstName: String,
  lastName: String,
  email: String,
  phone: String?,
  location: {
    city: String?,
    state: String?,
    country: String?,
  },
  experienceYears: Number,
  currentTitle: String?,
  currentCompany: String?,
  skills: [String],
  resume: {
    url: String?,
    fileName: String?,
    uploadedAt: Date?,
  },
  linkedinUrl: String?,
  portfolioUrl: String?,
  
  // Pipeline tracking
  applications: [{
    jobId: ObjectId,
    currentStage: String,      // "applied" | "screened" | "assessment" | "interview" | "offer" | "joined" | "rejected"
    status: String,            // "active" | "on_hold" | "rejected" | "hired"
    matchScore: Number?,       // 0-100, computed
    skillGap: [String],
    recommendation: String?,
    appliedAt: Date,
    stageHistory: [{
      stage: String,
      changedAt: Date,
      changedBy: ObjectId,
      note: String?,
    }],
  }],

  notes: [{
    content: String,
    authorId: ObjectId,
    createdAt: Date,
    isPrivate: Boolean,
  }],

  source: String?,             // "linkedin" | "referral" | "career_page" | "agency"
  tags: [String],
  isDeleted: Boolean,
  createdBy: ObjectId,
  createdAt: Date,
  updatedAt: Date,
}
```

**Indexes:**
- `{ organizationId: 1, email: 1 }`
- `{ organizationId: 1, "applications.jobId": 1 }`
- `{ organizationId: 1, "applications.currentStage": 1 }`
- `{ organizationId: 1, firstName: "text", lastName: "text", email: "text", skills: "text" }`

---

### 3.5 Assessments

```javascript
{
  _id: ObjectId,
  organizationId: ObjectId,
  candidateId: ObjectId,
  jobId: ObjectId,
  title: String,               // "Technical Screening - React"
  type: String,                // "technical" | "behavioral" | "cognitive" | "custom"
  status: String,              // "pending" | "in_progress" | "completed" | "expired"
  questions: [{
    question: String,
    type: String,              // "mcq" | "coding" | "essay"
    options: [String]?,
    correctAnswer: String?,
    candidateAnswer: String?,
    score: Number?,              // per question
    maxScore: Number,
  }],
  totalScore: Number?,
  maxScore: Number,
  passThreshold: Number,         // e.g., 70
  passed: Boolean?,
  startedAt: Date?,
  completedAt: Date?,
  duration: Number?,             // minutes allowed
  assignedBy: ObjectId,
  createdAt: Date,
  updatedAt: Date,
}
```

**Indexes:**
- `{ organizationId: 1, candidateId: 1 }`
- `{ organizationId: 1, jobId: 1, status: 1 }`

---

### 3.6 Interviews

```javascript
{
  _id: ObjectId,
  organizationId: ObjectId,
  candidateId: ObjectId,
  jobId: ObjectId,
  title: String,               // "Technical Round 1"
  type: String,                // "phone" | "video" | "onsite" | "panel"
  status: String,              // "scheduled" | "completed" | "cancelled" | "no_show"
  scheduledAt: Date,
  duration: Number,            // minutes
  location: String?,           // room or meeting link
  interviewers: [{
    userId: ObjectId,
    feedback: String?,
    rating: Number?,           // 1-5
    submittedAt: Date?,
  }],
  overallRating: Number?,
  feedback: String?,
  notes: String?,
  scheduledBy: ObjectId,
  createdAt: Date,
  updatedAt: Date,
}
```

**Indexes:**
- `{ organizationId: 1, scheduledAt: 1 }`
- `{ organizationId: 1, candidateId: 1 }`
- `{ organizationId: 1, "interviewers.userId": 1, scheduledAt: 1 }`

---

### 3.7 Notifications

```javascript
{
  _id: ObjectId,
  organizationId: ObjectId,
  userId: ObjectId,            // recipient
  type: String,                // "candidate_applied" | "interview_scheduled" | "assessment_completed" | "offer_accepted"
  title: String,
  message: String,
  entityType: String?,         // "candidate" | "job" | "interview" | "assessment"
  entityId: ObjectId?,
  isRead: Boolean,
  readAt: Date?,
  createdAt: Date,
}
```

**Indexes:**
- `{ userId: 1, isRead: 1, createdAt: -1 }`
- `{ organizationId: 1, createdAt: -1 }`

---

### 3.8 Activity Logs

```javascript
{
  _id: ObjectId,
  organizationId: ObjectId,
  userId: ObjectId,            // actor
  action: String,              // "user.login" | "candidate.created" | "job.published" | "interview.scheduled"
  entityType: String,          // "user" | "candidate" | "job" | "interview" | "assessment"
  entityId: ObjectId?,
  metadata: Object,            // flexible payload
  ipAddress: String?,
  userAgent: String?,
  createdAt: Date,
}
```

**Indexes:**
- `{ organizationId: 1, createdAt: -1 }`
- `{ organizationId: 1, userId: 1, createdAt: -1 }`
- `{ organizationId: 1, entityType: 1, entityId: 1 }`

**Note:** Activity logs are append-only. Never update or delete.

---

## 4. Denormalization Strategy

| Field | Location | Updated When |
|-------|----------|--------------|
| `Job.applicantCount` | Job doc | Candidate applies / application removed |
| `Application.matchScore` | Candidate.applications[] | Job skills change or candidate skills update |
| `Interview.overallRating` | Interview doc | All interviewer feedback submitted |

Use **MongoDB transactions** when updating related documents atomically.

---

## 5. Seed Data Plan

For development and demo:

| Collection | Count | Purpose |
|------------|-------|---------|
| Organizations | 1 | Demo tenant |
| Users | 4 | One per role |
| Jobs | 10 | Mix of statuses |
| Candidates | 50 | Various pipeline stages |
| Assessments | 30 | Mix of completed/pending |
| Interviews | 20 | Past and upcoming |
| Notifications | 15 | Mix read/unread |
| Activity Logs | 100 | Realistic timeline |

---

## 6. Migration Strategy

MongoDB is schemaless, but Mongoose enforces structure. For schema changes:

1. Add new fields with defaults (backward compatible)
2. Run migration script to backfill
3. Remove deprecated fields in next release

Store migration scripts in `backend/scripts/migrations/`.

---

## Next Document

→ [03-api-design.md](./03-api-design.md)
