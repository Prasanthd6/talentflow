# TalentFlow AI — UI Wireframes & Design System

> ASCII wireframes for planning · Figma recommended for portfolio presentation

---

## 1. Design System Foundations

### Color Palette (CSS Variables)

```css
/* Light Mode */
--background:        0 0% 100%;
--foreground:        222 47% 11%;
--primary:           221 83% 53%;      /* Blue — trust, enterprise */
--primary-foreground: 210 40% 98%;
--secondary:         210 40% 96%;
--muted:             210 40% 96%;
--muted-foreground:  215 16% 47%;
--accent:            210 40% 96%;
--destructive:       0 84% 60%;
--border:            214 32% 91%;
--ring:              221 83% 53%;
--success:           142 76% 36%;
--warning:           38 92% 50%;

/* Dark Mode */
--background:        222 47% 6%;
--foreground:        210 40% 98%;
--primary:           217 91% 60%;
--card:              222 47% 9%;
--border:            217 33% 17%;
```

### Typography

| Element | Font | Size | Weight |
|---------|------|------|--------|
| H1 (Page Title) | Inter | 30px | 700 |
| H2 (Section) | Inter | 20px | 600 |
| Body | Inter | 14px | 400 |
| Small / Label | Inter | 12px | 500 |
| Metric Number | Inter | 36px | 700 |

### Spacing Scale

Tailwind default: 4px base unit. Key spacing: `p-4` (16px), `p-6` (24px), `gap-4`, `gap-6`.

### Border Radius

- Cards: `rounded-lg` (8px)
- Buttons: `rounded-md` (6px)
- Avatars: `rounded-full`

---

## 2. App Shell Layout

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ ┌──────────┐ ┌────────────────────────────────────────────────────────────┐ │
│ │          │ │  🔍 Search...          ⌘K    🔔(3)   🌙/☀️   👤 Jane R. ▾  │ │
│ │ Talent   │ ├────────────────────────────────────────────────────────────┤ │
│ │ Flow AI  │ │  Home  /  Dashboard                                      │ │
│ │          │ ├────────────────────────────────────────────────────────────┤ │
│ │ ──────── │ │                                                            │ │
│ │          │ │                                                            │ │
│ │ 📊 Dash  │ │                    MAIN CONTENT AREA                       │ │
│ │ 👥 Cand  │ │                                                            │ │
│ │ 💼 Jobs  │ │                                                            │ │
│ │ 📝 Assess│ │                                                            │ │
│ │ 📅 Interv│ │                                                            │ │
│ │ 📈 Analyt│ │                                                            │ │
│ │          │ │                                                            │ │
│ │ ──────── │ │                                                            │ │
│ │ ⚙ Settings│ │                                                            │ │
│ │          │ │                                                            │ │
│ └──────────┘ └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────┘

Sidebar: 256px expanded · 64px collapsed (icon-only)
Navbar:   64px height, sticky top
Content:  max-width none, padding 24px
```

### Mobile Layout (< 768px)

```
┌─────────────────────────┐
│ ☰  TalentFlow    🔔 👤 │
├─────────────────────────┤
│                         │
│    MAIN CONTENT         │
│    (full width)         │
│                         │
├─────────────────────────┤
│ 📊  👥  💼  📅  ⚙      │  ← Bottom tab bar
└─────────────────────────┘
```

---

## 3. Authentication Pages

### Login

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│     ┌─────────────────────────────────────────┐         │
│     │         🏢 TalentFlow AI                │         │
│     │                                         │         │
│     │  Welcome back                           │         │
│     │  Sign in to your account                │         │
│     │                                         │         │
│     │  Email                                  │         │
│     │  ┌─────────────────────────────────┐    │         │
│     │  │ jane@acme.com                   │    │         │
│     │  └─────────────────────────────────┘    │         │
│     │                                         │         │
│     │  Password                               │         │
│     │  ┌─────────────────────────────────┐    │         │
│     │  │ ••••••••••                      │    │         │
│     │  └─────────────────────────────────┘    │         │
│     │                          Forgot password?│         │
│     │                                         │         │
│     │  ┌─────────────────────────────────┐    │         │
│     │  │         Sign In                 │    │         │
│     │  └─────────────────────────────────┘    │         │
│     │                                         │         │
│     │  Don't have an account? Register        │         │
│     └─────────────────────────────────────────┘         │
│                                                         │
└─────────────────────────────────────────────────────────┘
        Centered card, max-width 400px, subtle gradient bg
```

---

## 4. Dashboard (Executive View)

```
┌─────────────────────────────────────────────────────────────────────────┐
│  Dashboard                                           [Date Range ▾]     │
│  Welcome back, Jane. Here's your hiring overview.                       │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │ Total    │ │ Active   │ │ Candid-  │ │ Inter-   │ │ Offers   │      │
│  │ Jobs     │ │ Jobs     │ │ ates     │ │ views    │ │ Sent     │      │
│  │   24     │ │   12     │ │   342    │ │   18     │ │    5     │      │
│  │  ↑ 12%   │ │  ↑ 3     │ │  ↑ 28    │ │  this wk │ │  3 acc.  │      │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────────┘      │
│                                                                         │
│  ┌─────────────────────────────┐  ┌─────────────────────────────┐      │
│  │  HIRING FUNNEL              │  │  KEY METRICS                │      │
│  │                             │  │                             │      │
│  │  Applied     █████████ 342  │  │  Conversion Rate    2.3%   │      │
│  │  Screened    ██████   210   │  │  Time to Hire      28 days │      │
│  │  Assessment  ████      98   │  │  Time to Fill      35 days │      │
│  │  Interview   ██        45   │  │  Offer Accept      66.7%   │      │
│  │  Offer       █         12   │  │                             │      │
│  │  Joined      ▌          8   │  │  ┌─────────────────────┐   │      │
│  │                             │  │  │  Line chart: hires  │   │      │
│  │  [Recharts horizontal bar]  │  │  │  over time          │   │      │
│  └─────────────────────────────┘  │  └─────────────────────┘   │      │
│                                     └─────────────────────────────┘      │
│                                                                         │
│  ┌─────────────────────────────┐  ┌─────────────────────────────┐      │
│  │  RECENT ACTIVITY            │  │  UPCOMING INTERVIEWS          │      │
│  │  • John applied to Sr Dev   │  │  Today 2:00 PM - Sarah M.     │      │
│  │  • Job "PM" published       │  │  Today 4:30 PM - Mike T.      │      │
│  │  • Assessment completed     │  │  Tomorrow 10 AM - Lisa K.     │      │
│  └─────────────────────────────┘  └─────────────────────────────┘      │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 5. Candidates List

```
┌─────────────────────────────────────────────────────────────────────────┐
│  Candidates                                    [+ Add Candidate]        │
├─────────────────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────┐  Stage ▾  Status ▾  Job ▾  [Filters] │
│  │ 🔍 Search candidates...      │                                       │
│  └──────────────────────────────┘                                       │
│                                                                         │
│  ☐ Select All    Bulk Actions ▾                                         │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ ☐ │ Name          │ Email        │ Exp │ Skills    │ Match │ Stage│
│  ├───┼───────────────┼──────────────┼─────┼───────────┼───────┼──────┤   │
│  │ ☐ │ 👤 John Smith │ john@...     │ 5yr │ React,TS  │ █ 85% │ Intv │   │
│  │ ☐ │ 👤 Sarah Lee  │ sarah@...    │ 3yr │ Python    │ █ 72% │ Scr  │   │
│  │ ☐ │ 👤 Mike Chen  │ mike@...     │ 8yr │ Java,AWS  │ █ 91% │ Offer│   │
│  │ ☐ │ 👤 Lisa Park  │ lisa@...     │ 2yr │ UI/UX     │ █ 45% │ Rej  │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                         │
│  Showing 1-20 of 342          [← Prev]  1  2  3 ... 18  [Next →]       │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 6. Candidate Profile Page

```
┌─────────────────────────────────────────────────────────────────────────┐
│  ← Back to Candidates                                                   │
├─────────────────────────────────────────────────────────────────────────┤
│  ┌────────┐  John Smith                    Match Score: ████████░░ 85%   │
│  │ Avatar │  Senior React Developer         Strong Fit · React, TS, Node │
│  │        │  john@email.com · San Francisco                              │
│  └────────┘  [Move Stage ▾]  [Schedule Interview]  [Add Note]           │
├─────────────────────────────────────────────────────────────────────────┤
│  [Overview] [Skills] [Resume] [Assessments] [Interviews] [Notes] [Timeline│
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  PERSONAL INFO              │  PIPELINE STATUS                         │
│  Experience: 5 years        │  Current: Interview                      │
│  Current: Dev @ TechCo      │  Applied to: Senior React Dev            │
│  Location: San Francisco    │  Applied: Jun 1, 2026                    │
│                             │                                          │
│  SKILLS                     │  SKILL GAP                               │
│  [React] [TypeScript]       │  Missing: GraphQL                        │
│  [Node.js] [AWS]            │                                          │
│                             │  TIMELINE                                │
│  RESUME                     │  ● Applied — Jun 1                       │
│  📄 resume_john.pdf         │  ● Screened — Jun 3                      │
│  [View] [Download]          │  ● Assessment — Jun 5 (Score: 88)        │
│                             │  ● Interview — Jun 12 (Scheduled)        │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 7. Job Management

### Jobs List

```
┌─────────────────────────────────────────────────────────────────────────┐
│  Jobs                                              [+ Create Job]       │
├─────────────────────────────────────────────────────────────────────────┤
│  [All] [Published] [Draft] [Closed] [Archived]                          │
│                                                                         │
│  ┌────────────────────────────┐  ┌────────────────────────────┐        │
│  │ Senior React Developer     │  │ Product Manager            │        │
│  │ 🟢 Published · Remote      │  │ 🟡 Draft · New York        │        │
│  │ 45 applicants · 3 offers   │  │ 0 applicants               │        │
│  │ React, TS, 5+ yrs          │  │ Product, Agile, 3+ yrs     │        │
│  │ [View] [Edit] [Analytics]  │  │ [Edit] [Publish]           │        │
│  └────────────────────────────┘  └────────────────────────────┘        │
└─────────────────────────────────────────────────────────────────────────┘
```

### Job Analytics Tab

```
┌─────────────────────────────────────────────────────────────────────────┐
│  Senior React Developer > Analytics                                     │
├─────────────────────────────────────────────────────────────────────────┤
│  Applicants: 45    Conversion: 17.8%    Avg Time in Pipeline: 21 days  │
│                                                                         │
│  ┌─────────────────────────────┐  ┌─────────────────────────────┐      │
│  │  Job Hiring Funnel          │  │  Hiring Velocity            │      │
│  │  [Funnel chart]             │  │  [Area chart: apps/week]    │      │
│  └─────────────────────────────┘  └─────────────────────────────┘      │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 8. Assessment Analytics

```
┌─────────────────────────────────────────────────────────────────────────┐
│  Assessment Analytics                                                   │
├─────────────────────────────────────────────────────────────────────────┤
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │Completion│ │ Avg Score│ │ Highest  │ │ Lowest   │ │ Pass Rate│      │
│  │  78.5%   │ │  72.3    │ │   98     │ │   34     │ │  65.2%   │      │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────────┘      │
│                                                                         │
│  ┌─────────────────────────────┐  ┌─────────────────────────────┐      │
│  │  Score Distribution         │  │  Pass / Fail Breakdown      │      │
│  │  [Bar Chart - Recharts]     │  │  [Pie Chart - Recharts]     │      │
│  └─────────────────────────────┘  └─────────────────────────────┘      │
│                                                                         │
│  ┌───────────────────────────────────────────────────────────────┐      │
│  │  Average Score Over Time                                      │      │
│  │  [Line / Area Chart - Recharts]                               │      │
│  └───────────────────────────────────────────────────────────────┘      │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 9. Command Palette (⌘K)

```
┌─────────────────────────────────────────────────────────┐
│  🔍  Type a command or search...                        │
├─────────────────────────────────────────────────────────┤
│  NAVIGATION                                             │
│    → Go to Dashboard                                    │
│    → Go to Candidates                                   │
│    → Go to Jobs                                         │
│                                                         │
│  ACTIONS                                                │
│    → Create new candidate                               │
│    → Create new job                                     │
│    → Schedule interview                                 │
│                                                         │
│  RECENT                                                 │
│    👤 John Smith — Candidate                            │
│    💼 Senior React Developer — Job                      │
└─────────────────────────────────────────────────────────┘
        Modal overlay, centered, max-width 560px
```

---

## 10. Notification Dropdown

```
                              ┌──────────────────────────────┐
                              │  Notifications  Mark all read│
                              ├──────────────────────────────┤
                              │ 🔵 John applied to Sr Dev    │
                              │    2 minutes ago             │
                              │ 🔵 Interview with Sarah      │
                              │    scheduled for tomorrow    │
                              │ ⚪ Assessment completed      │
                              │    Mike Chen — Score: 88     │
                              │ ⚪ Offer accepted by Lisa    │
                              │    yesterday                 │
                              ├──────────────────────────────┤
                              │      View all notifications  │
                              └──────────────────────────────┘
```

---

## 11. Settings Page

```
┌─────────────────────────────────────────────────────────────────────────┐
│  Settings                                                               │
├──────────────┬──────────────────────────────────────────────────────────┤
│  Profile     │  PROFILE SETTINGS                                        │
│  Organization│                                                          │
│  Theme       │  [Avatar upload]                                         │
│  Notifications│ First Name    [Jane        ]                            │
│              │  Last Name     [Recruiter   ]                            │
│              │  Email         jane@acme.com (read-only)                 │
│              │  Department    [HR          ]                            │
│              │                                                          │
│              │  [Save Changes]                                          │
└──────────────┴──────────────────────────────────────────────────────────┘
```

---

## 12. Component Inventory Checklist

Before coding each page, ensure these exist:

- [ ] `DashboardLayout` (sidebar + navbar + breadcrumbs)
- [ ] `StatCard` with trend indicator
- [ ] `DataTable` with sort, select, pagination
- [ ] `FilterPanel` / filter chips
- [ ] `MatchScoreBar` (progress + color coding)
- [ ] `StageBadge` (color per pipeline stage)
- [ ] `HiringFunnelChart`
- [ ] `EmptyState` / `LoadingSkeleton`
- [ ] `CommandPalette`
- [ ] `NotificationDropdown`

---

## 13. Accessibility Checklist

- [ ] All interactive elements keyboard-navigable
- [ ] Focus rings visible (`ring-2 ring-primary`)
- [ ] Color contrast ≥ 4.5:1 for text
- [ ] `aria-label` on icon-only buttons
- [ ] Table headers associated with cells
- [ ] Form fields linked to labels
- [ ] Skip-to-content link
- [ ] Reduced motion respects `prefers-reduced-motion`

---

## Next Document

→ [06-frontend-plan.md](./06-frontend-plan.md)
