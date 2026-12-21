# PLAN.md — DentalSkill AI Implementation Plan

> Follows the **A-to-Z Vibe Coding Roadmap**: Phase 0 & 1 complete before any code scaffolding.

---

## Phase 0: Environment & Context (Done)
- [x] Initialize Git on `main` and link `origin` (`https://github.com/saifadel20071234-sudo/DentalSkill.git`).
- [x] Create `.gitignore` and `AGENTS.md`.
- [x] Initial commit and push (`4a12492`).

## Phase 1: Specification & Vision Unification (Done)
- [x] Conduct `interview-me` requirements discovery.
- [x] Unify Web Guide + Device Proposal + Brand Poster into `SPEC.md`.
- [x] User selected final **UI/UX Design Direction:** `12. Navy & Light Sky (#0B2545 + #38BDF8)` + `02. Slim Icon Rail` (`#EEF6FC`, `#FFFFFF`, `#BAE6FD`, `#0B2545`, `#0EA5E9`, `#38BDF8`, `8px`, `Inter + Dubai`).

---

## Phase 2 & 3: Architecture & Design System (Done)
- [x] Define **Design Tokens** (`12. Navy & Light Sky + 02. Slim Icon Rail` locked in `AGENTS.md`).
- [x] Define **Next.js App Router Structure** (`src/app`, `src/components`, `src/data/mockData.ts`, `src/context/AppContext.tsx`).
- [x] Design **Shared App Shell** (Responsive Header with `AR/EN` toggle + Role-Based Logout + Slim Icon Rail + Student 5-Step Progress Bar).

## Phase 4 (V1 — Complete Frontend): Incremental Implementation (Done)
- [x] **Slice 1 — Foundation, Tokens & AppShell:** Next.js + Tailwind setup, i18n dictionary (`AR` + `EN`), `AppShell` (`02. Slim Icon Rail`, `AR/EN` toggle, Logout, 5-step student progress bar), and `12. Navy & Light Sky` tokens.
- [x] **Slice 2 — Role-Based Login (`/`, `/login`):** Unified login selecting **Student (`طالب`)**, **Doctor (`دكتور`)**, or **Admin (`أدمن`)** with `StepGuard` route enforcement.
- [x] **Slice 3 — Student Portal (`/student/*`):** Dashboard (`2.5` rate, GPA), Stages (`1→2→3`), Profile & QR Link, Wrong Answers, Performance History, and **Final Result (`/student/result`)**.
- [x] **Slice 4 — Interactive MCQ Engine (`/student/exam`):** Timed quiz, auto-save indicator, instant feedback with explanations, and strict unlock of Step 3 (`/student`).
- [x] **Slice 5 — Practical Device Simulator (`/device`):** Dark navy-slate `#0A192F` 4-screen hardware simulator (`Login` → `Training` → `Error Alert` → `92% Result`), unlocking Step 5 (`/student/result`).
- [x] **Slice 6 — Doctor Portal (`/doctor/*`):** Student eligibility table, AI Carving Inspector (`Approve` / `Request Re-eval` / `Doctor Note`), and Question Bank management.
- [x] **Slice 7 — Admin Portal (`/admin/*`):** Exam Control (`Open/Close/Archive/+1 Attempt`) & live Audit Logs viewer.
- [x] **Slice 8 — Verification:** `tsc --noEmit` & `next build` passed with 0 errors across all 15 routes (`17/17` static pages).

---

## Phase 5–9 (V2 — Deferred Until Doctor Approves V1)
- [ ] **Doctor-Controlled 3-Day Exam Unlock Workflow (Locked Spec):**
  1. **Day 1 (First Login):** MCQ Exam → Practical Exam 1 → Grades & GPA Dashboard → `إنهاء` (Logout for next student).
  2. **Waiting State:** Any login before the Doctor opens Exam 2 routes straight to **Grades & GPA Dashboard**.
  3. **Doctor Unlocks Exam 2:** Next login skips MCQ & Exam 1 and opens **Practical Exam 2** directly → Grades & GPA Dashboard → `إنهاء`.
  4. **Waiting State:** Any login before the Doctor opens Exam 3 routes straight to **Grades & GPA Dashboard**.
  5. **Doctor Unlocks Exam 3:** Next login opens **Practical Exam 3** directly → Final Decision (3-exam average ≥ `75%` = Pass / `< 75%` = Locked) + Grades & GPA Dashboard → `إنهاء`.
- [ ] PostgreSQL Schema & Connection Pooling (Neon).
- [ ] Backend APIs + Server-Side RBAC & Auth (`Argon2id`, `HttpOnly` cookies, `MFA`).
- [ ] Server-Side MCQ Grading & Stage-Gating Engine.
- [ ] Device API (`Idempotency-Key`, `QR` Session Token) & CV Integration.
- [ ] Security Hardening (OWASP Top 10, Rate Limiting, Audit Logs) & Automated Tests.
- [ ] Production Deployment on Vercel + Monitoring.
