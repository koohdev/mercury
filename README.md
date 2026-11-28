<div align="center">

<img src="./public/elevate-blimp-logo.png" alt="Elevate Clipping Logo" width="140" />

# Elevate Clipping (Clocky)

**Internal Operations & Moderator Tracking Portal**

[![Next.js](https://img.shields.io/badge/Next.js-16.2.10-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-blue?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL_%26_Auth-3ecf8e?style=flat-square&logo=supabase)](https://supabase.com/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?style=flat-square&logo=vercel)](https://vercel.com/)

<p align="center">
  A streamlined, purpose-built operations portal engineered for content moderation teams and management. Built to eliminate operational friction with real-time shift logging, mandatory end-of-shift accountability summaries, multi-timezone scheduling, fast response templates, campaign tracking, and transparent pay visibility.
</p>

</div>

---

## Table of Contents

- [Overview & Problem Solved](#overview--problem-solved)
- [Key Features](#key-features)
  - [For Content Moderators](#for-content-moderators)
  - [For Managers & Admins](#for-managers--admins)
- [Screenshots & UI Showcase](#screenshots--ui-showcase)
- [Technology Stack](#technology-stack)
- [Project Architecture](#project-architecture)
- [Role-Based Access Control (RBAC)](#role-based-access-control-rbac)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation & Setup](#installation--setup)
  - [Database Setup & Migrations](#database-setup--migrations)
  - [Running the App](#running-the-app)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Database Schema Overview](#database-schema-overview)

---

## Overview & Problem Solved

Legacy operational platforms often clutter daily workflows with extraneous marketing and CRM modules, creating friction for remote moderators. **Elevate Clipping** removes all non-essential bloat, focusing entirely on operational efficiency and accountability.

### Core Value Drivers

1. **End-of-Shift Accountability:** Enforces mandatory work summaries upon clocking out. No shift can be closed without documenting completed tasks.
2. **Frictionless Time Tracking:** One-click clock in/out and break tracking with an active persistent timer, optimistic UI updates, and conflict safeguards.
3. **Timezone Harmonization:** Eliminates cross-timezone confusion by allowing moderators to enter and view schedules in their local time (e.g., `Asia/Manila`, `America/New_York`) while automatically standardizing all timestamps to UTC in the database.
4. **Transparent Pay & Requests:** Self-service earnings ledger, bi-weekly projections, and a structured dispute/pay adjustment request workflow.
5. **Real-time Administrative Control:** Live presence dashboard (online, on break, offline), instant schedule management, campaign assignments, and one-click shift data export.

---

## Key Features

### For Content Moderators

- ⏱️ **Precision Time Clock & Break Tracker:** Start shifts, take breaks, and resume with a live client-side timer. Single-active-shift constraints prevent duplicate or overlapping records.
- 📝 **Mandatory Shift Summaries:** End-of-shift modal enforces detailed descriptions of tasks completed before concluding a shift.
- 🔥 **Weekly Shift Streaks:** Interactive 7-day streak tracker gamifying consistency and providing immediate visual feedback on weekly targets.
- 📅 **Team Schedule with Local Timezone Translation:** View assigned weekly shifts automatically translated from UTC into the moderator's local timezone.
- 📋 **Response Templates & Instant Copy:** High-frequency canned responses organized by category (*AI Content*, *Botting*, *Branding*) with 1-click clipboard copy.
- 💼 **My Campaigns:** Overview of active campaigns, operational briefs, and individual moderator assignments.
- 🕒 **Weekly Availability Matrix:** Configure recurring 7-day available hours with start/end times.
- 💰 **Pay Ledger & Change Requests:** Transparent view of monthly base rate, current pay cycle earnings, and a dedicated submission form for pay rate adjustments.
- 👁️ **Privacy Mode:** Toggle on/off sensitive financial figures across the dashboard for public or streaming environments.

### For Managers & Admins

- 📊 **Real-time Operations Dashboard:** Live counts of active moderators, members on break, and offline staff, backed by Supabase Realtime WebSocket events.
- 👥 **User Account Provisioning (Admin):** Create new moderator, manager, or admin accounts, define individual monthly pay rates, and toggle account activation status.
- 🎯 **Campaign Management (Admin & Manager):** Create, edit, and assign campaigns to specific moderators with target criteria and active status.
- 🗓️ **Interactive Schedule Builder:** Drag, resize, assign, and delete shifts directly on the team calendar view.
- 💵 **Pay Change Review Queue:** Review submitted pay increase/adjustment requests with one-click approve or deny workflows and administrative audit notes.
- 📜 **Global Shift Logs & CSV Export:** Search, filter, and audit all shifts across the organization by date range and moderator, with instant CSV export for payroll processing.

---

## Screenshots & UI Showcase

| Moderator Dashboard | Team Schedule |
| :---: | :---: |
| ![Moderator Dashboard](./screenshots/02_dashboard.png) | ![Team Schedule](./screenshots/03_schedule.png) |
| *Live shift timer, weekly streaks, and projected pay* | *Interactive multi-timezone shift calendar* |

| Response Templates | Availability Planner |
| :---: | :---: |
| ![Response Templates](./screenshots/07_templates.png) | ![Availability Planner](./screenshots/04_availability.png) |
| *Categorized canned responses with 1-click copy* | *Weekly recurring availability matrix* |

| Campaigns & Assignments | Pay Ledger & Requests |
| :---: | :---: |
| ![Campaigns](./screenshots/08_campaigns.png) | ![Pay Ledger](./screenshots/05_pay.png) |
| *Campaign tracking and moderator assignments* | *Transparent pay breakdown and adjustment requests* |

| User Management (Admin) | Global Audit Logs (Admin) |
| :---: | :---: |
| ![User Management](./screenshots/10_admin_users.png) | ![Shift Logs](./screenshots/09_logs.png) |
| *Provisioning and pay rate configuration* | *Filterable shift logs with CSV data export* |

---

## Technology Stack

| Layer | Technology | Details |
| :--- | :--- | :--- |
| **Framework** | [Next.js 16](https://nextjs.org/) | App Router, React Server Components (RSC), Server Actions, and Route Middleware |
| **UI Library** | [React 19](https://react.dev/) | React 19 concurrent features, `useOptimistic`, `useTransition` |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) | Strict type definitions, autogenerated database types |
| **Database & Auth** | [Supabase](https://supabase.com/) | Managed PostgreSQL, Row Level Security (RLS), Supabase Auth (`@supabase/ssr`), and Realtime |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) | CSS-first configuration via `@theme`, dark-canvas Linear-inspired design system |
| **Components** | [Radix UI](https://www.radix-ui.com/) & [shadcn/ui](https://ui.shadcn.com/) | Accessible dialogs, popovers, select menus, sheets, tabs, tooltips |
| **Icons & Media** | [Lucide React](https://lucide.dev/) | Consistent iconography across navigation, actions, and status indicators |
| **Data Tables** | [TanStack Table v8](https://tanstack.com/table) | Sortable, filterable client & server data grids |
| **Data Viz** | [Recharts 3](https://recharts.org/) | Responsive pay and activity area charts |
| **Drag & Drop** | [@dnd-kit](https://dndkit.com/) | Drag-and-drop schedule management and slot sorting |
| **Dates & Timezone** | `date-fns` & `date-fns-tz` | Lightweight UTC standardizations and client timezone conversion |
| **Validation** | [Zod 4](https://zod.dev/) | Runtime schema validation for forms and Server Actions |
| **Feedback** | [Sonner](https://sonner.emilkowal.ski/) | Toast notifications for async server operations |

---

## Project Architecture

```
clocky/
├── public/                       # Static assets (logos, icons, brand media)
├── screenshots/                  # High-fidelity preview captures for documentation
├── brand_images/                 # Brand and mascot assets (Froggy, Sanrio, Blimp)
├── docs/                         # Specifications & technical design docs
│   ├── ARCHITECTURE.md           # Full technical and architectural specification
│   ├── DESIGN.md                 # Design system tokens and styling principles
│   ├── PRD.md                    # Product Requirements Document
│   └── TASKS.md                  # Development checklist and implementation log
├── supabase/
│   ├── migrations/               # PostgreSQL schema migrations (00001 - 00011)
│   ├── seed.sql                  # Seed data with test users, templates, and categories
│   └── config.toml               # Supabase local development configuration
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── (auth)/               # Unauthenticated layouts and login views
│   │   │   └── login/            # Clean credential-based authentication
│   │   ├── (dashboard)/          # Authenticated application views
│   │   │   ├── admin/            # Admin-only operations (users, pay, campaigns, logs)
│   │   │   ├── availability/     # Weekly moderator availability planner
│   │   │   ├── campaigns/        # Active campaigns and assignments
│   │   │   ├── dashboard/        # Moderator & Admin dashboard variants
│   │   │   ├── logs/             # Personal shift history & summaries
│   │   │   ├── pay/              # Pay records and adjustment request dialogs
│   │   │   ├── schedule/         # Team calendar and shift assignment views
│   │   │   ├── settings/         # Profile, timezone, and security preferences
│   │   │   └── templates/        # Categorized canned response templates
│   │   ├── globals.css           # Tailwind v4 @theme design system definitions
│   │   ├── layout.tsx            # Global HTML wrapper with Theme & Privacy providers
│   │   └── manifest.ts           # PWA web app manifest
│   ├── components/               # UI components
│   │   ├── dashboard/            # ClockWidget, PayWidget, ShiftStreak, CreateCampaignWidget
│   │   ├── layout/               # Header, Sidebar, and NotificationBell components
│   │   ├── schedule/             # ScheduleManager, CalendarHeader, WeekCalendar
│   │   ├── ui/                   # Reusable shadcn/Radix primitives (dialog, button, etc.)
│   │   └── app-sidebar.tsx       # Primary responsive application sidebar
│   ├── context/                  # React contexts (PrivacyContext)
│   ├── hooks/                    # Custom hooks (useTimer, useNotifications, use-mobile)
│   ├── lib/
│   │   ├── actions/              # Next.js Server Actions (auth, clock, pay, schedule, etc.)
│   │   ├── supabase/             # Client, Server, Admin, and Middleware Supabase clients
│   │   ├── types/                # Database types and domain interfaces
│   │   └── utils/                # Date formatting, timezone translations, streak calculation
│   └── middleware.ts             # Edge session validation and role guard
├── .env.example                  # Environment variable template
├── package.json
└── tsconfig.json
```

---

## Role-Based Access Control (RBAC)

User roles are persisted in `public.profiles.role` and mirrored in the Supabase Auth JWT custom claim (`app_metadata.role`). Route protection is enforced at the edge via `src/middleware.ts` and backed by PostgreSQL Row Level Security (RLS).

| Feature / Capability | Moderator | Manager | Admin |
| :--- | :---: | :---: | :---: |
| **Clock In / Out & Shift Summaries** | ✅ | ✅ | ✅ |
| **View Personal Shifts & Logs** | ✅ | ✅ | ✅ |
| **Submit Availability & Pay Requests** | ✅ | ✅ | ✅ |
| **Copy Response Templates** | ✅ | ✅ | ✅ |
| **Create & Manage Response Templates** | ❌ | ✅ | ✅ |
| **Manage Team Schedule (Assign/Edit Shifts)** | ❌ | ✅ | ✅ |
| **Manage Campaigns & Assignments** | ❌ | ✅ | ✅ |
| **View All Team Members' Shift Logs** | ❌ | ✅ | ✅ |
| **Review & Approve Pay Requests** | ❌ | ❌ | ✅ |
| **User Account Provisioning & Deactivation** | ❌ | ❌ | ✅ |
| **Configure User Pay Rates** | ❌ | ❌ | ✅ |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v20.x or later recommended)
- [npm](https://www.npmjs.com/), [pnpm](https://pnpm.io/), or [bun](https://bun.sh/)
- A [Supabase](https://supabase.com/) project (Cloud or local Supabase CLI)

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-org/clocky.git
   cd clocky
   ```

2. **Install project dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Copy the `.env.example` template to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Fill in your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```

### Database Setup & Migrations

If using the Supabase CLI locally:
```bash
# Initialize and apply all migrations
supabase db reset
```

If connecting to an existing Supabase Cloud project, apply the SQL migrations located in `supabase/migrations/` in numerical order (`00001` through `00011`), followed by `supabase/seed.sql` to populate initial template categories and test accounts.

#### Seed Test Accounts

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@mercurymarketing.com` | Defined in your Supabase Auth / Seed |
| **Moderator** | `mod1@mercurymarketing.com` | Defined in your Supabase Auth / Seed |
| **Moderator** | `mod2@mercurymarketing.com` | Defined in your Supabase Auth / Seed |

### Running the App

Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The application will automatically redirect unauthenticated traffic to `/login`.

---

## Environment Variables

| Variable | Scope | Purpose |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | Public (Client & Server) | Your Supabase Project REST/Realtime endpoint URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public (Client & Server) | Safe anon key for client-side queries protected by RLS |
| `SUPABASE_SERVICE_ROLE_KEY` | **Server-Only** | Privileged service key used for admin actions (user creation, admin overrides) |
| `NEXT_PUBLIC_APP_URL` | Optional | Canonical application base URL used for redirects |

> [!CAUTION]
> `SUPABASE_SERVICE_ROLE_KEY` bypasses all Row Level Security policies. It is loaded exclusively inside server-only modules (`src/lib/supabase/admin.ts`). Never prefix it with `NEXT_PUBLIC_` or import admin clients into client components.

---

## Available Scripts

| Script | Command | Description |
| :--- | :--- | :--- |
| **Development** | `npm run dev` | Launches the Next.js development server with hot-reloading |
| **Build** | `npm run build` | Compiles the production build with type checking |
| **Start** | `npm run start` | Runs the compiled production server |
| **Lint** | `npm run lint` | Runs ESLint validation across all TypeScript and React files |

---

## Database Schema Overview

The Postgres database enforces security boundaries and data integrity using native SQL functions, triggers, and Row Level Security:

- `profiles` — Extends Supabase auth users with legal names, role (`admin`, `manager`, `moderator`), contact handles (Discord/Whop), timezone, and monthly pay rates.
- `shifts` — Records shift sessions (`active`, `on_break`, `completed`), clock times, total durations, and mandatory shift completion summaries.
  - *Trigger:* `idx_one_active_shift_per_user` ensures a user cannot start multiple concurrent active shifts.
  - *Trigger:* `trg_calculate_shift_durations` automatically computes active working minutes excluding breaks upon completion.
- `breaks` — Tracks individual pause/resume intervals within an active shift.
- `schedule_entries` — Team schedule shift assignments containing start/end timestamps and assigned user IDs.
- `response_templates` & `template_categories` — Standardized response library with category filtering and sort order.
- `availability` — Weekly 7-day recurring availability matrix with UTC translation.
- `pay_records` & `pay_change_requests` — Pay ledger entries and moderator-initiated compensation review requests.
- `campaigns` & `campaign_assignments` — Campaign management and moderator assignments.
- `notifications` — In-app alerts triggered by schedule changes, pay decisions, or administrative announcements.

---

<div align="center">
  <sub>Built for Elevate Clipping • Engineered with Next.js & Supabase</sub>
</div>
