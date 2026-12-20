# SPEC.md — DentalSkill AI Platform Specification (V1 & V2)

> **Unified Product Requirements Document (PRD)** combining:
> 1. *DentalSkill_AI_Complete_Guide_v2.pdf* (Web Platform, MCQ Engine, Stage-Gating, Weighted GPA, Security & RBAC)
> 2. *Project 2: Dental Skill AI Proposal* (Kafrelsheikh University — 4 Device Screens, `Shape/Cusp/Surface/Occlusion` Criteria, `2.5` Minimum Cumulative Rate, Registration Card)
> 3. *Brand Poster* (`Dental Skill AI — Train • Evaluate • Excel | Precision in Every Practice`)

---

## 1. Product Vision & Core Philosophy
**DentalSkill AI** is a unified dental anatomy training and assessment ecosystem. It bridges theoretical knowledge (**MCQ & Stage-Gating**) with practical tooth carving (**Computer Vision & 3D Reference Comparison**) under strict faculty oversight (**Doctor-in-the-Loop**).

- **Academic Principle:** AI provides real-time diagnostic feedback and advisory scoring; **the Doctor/Instructor holds final grading authority**.
- **Eligibility Rule:** A student must maintain a **minimum cumulative training rate of `2.5`** (on a 4.0 scale) and pass sequential stages to qualify for final/summer exams.

---

## 2. Release Scope: V1 (Now) vs. V2 (Full A-to-Z)

### V1 — Complete Interactive Frontend Application (Current Target — Option 2)
- **Goal:** A complete, clickable **Frontend-only** Next.js application (App Router + React + TypeScript + Tailwind CSS) covering **every screen and role** in the platform using rich realistic mock data (`src/data/mockData.ts`), ready to evolve directly into V2.
- **V1 Complete Screen Inventory:**
  1. **Bilingual Support (`AR` default + `EN` full toggle)** + **Demo Role Switcher** (`Landing` / `Student` / `Device` / `Doctor` / `Admin`).
  2. **Landing Page (`/`):** Hero, *Train • Evaluate • Excel*, How It Works, Key Features, and direct CTA to Login/Demo.
  3. **Login Screen (`/login`):** University Student ID / Registration Card + Password + quick demo login.
  4. **Student Portal (`/student`):**
     - Dashboard: Cumulative Training Rate (`2.5` minimum eligibility threshold), Weighted GPA, Current Stage, and Quick Actions.
     - Stages (`/student/stages`): 3-Stage Progression Ladder (`Locked`, `Available`, `In Progress`, `Passed`).
     - Interactive MCQ Exam (`/student/exam`): Timed quiz, question randomization, periodic auto-save indicator, and instant advisory explanation.
     - Wrong Answers & Results (`/student/wrong-answers`): Mistake review with scientific source & explanation.
     - Profile & Performance History (`/student/profile`, `/student/history`): Student card, QR session link, and attempt timeline.
  5. **Practical Device Simulator (`/device` — Unified 4 Device Screens):**
     - *Screen 1:* Device Card/ID Login.
     - *Screen 2:* During Training (`Shape`, `Cusp`, `Surface`, `Occlusion` live meters + 3D reference).
     - *Screen 3:* Instant Error Alert (highlights mistake, explains cause, shows fix).
     - *Screen 4:* Result Display (`92%` accuracy ring + 4-criteria checklist + improvement tips).
  6. **Doctor Portal (`/doctor`):**
     - Student Cohort & Eligibility (`>= 2.5` vs `< 2.5` badge).
     - Practical Carving Review (`Approve`, `Request Re-evaluation`, `Doctor Notes`).
     - Question Bank CRUD (`/doctor/questions` — add/filter MCQ questions with difficulty & source).
  7. **Admin Portal (`/admin`):**
     - Exam Control Center (`Open Now`, `Close Now`, `Schedule`, `Grant Extra Attempt`, `Revoke Access`).
     - Users, Groups & Audit Logs (`/admin/audit-logs`) + Email Notification Logs.
  8. **4 UI States & Mobile-First:** Every view supports Data, Loading (Skeleton), Empty, and Error states, responsive from `375px` to Desktop.

### V2 — Full Production Platform (After V1 Approval)
- **Backend & Database:** FastAPI or Next.js API Routes + PostgreSQL (Neon with connection pooling).
- **Real Auth & RBAC:** Server-side sessions/JWT, `Argon2id`/`bcrypt` hashing, `MFA` for Admins, `Student / Doctor / Admin / Super Admin` enforcement on every API endpoint.
- **Server-Side Authority:** Question bank separated from exams, server-side MCQ grading (never send answer keys to client), backend-enforced stage-gating, and `Audit Logs`.
- **Device & AI Integration:** Secure Device API with `Idempotency-Key` (prevent duplicate submissions), `QR` session binding, and Python/OpenCV/YOLO/MediaPipe CV service.
- **Notifications & Launch:** Email reports (`Resend`/`SMTP`), rate limiting (`429`), security headers (`CSP`, `HSTS`), automated tests, and Vercel/Cloud deployment.

---

## 3. Practical Evaluation Criteria (Unified Model)
- **Device Criteria:** `Shape`, `Cusp`, `Surface`, `Occlusion`
- **Proposed Experimental Weights (Subject to Faculty Ratification):**
  - `Anatomical Accuracy`: **35%**
  - `Shape & Proportions`: **25%**
  - `Surface Quality`: **15%**
  - `Instrument Control`: **15%**
  - `Time Management`: **10%**
