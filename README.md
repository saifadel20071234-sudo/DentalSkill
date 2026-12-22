# DentalSkill AI — Project Structure

> **Train • Evaluate • Improve** — Organized architecture separating Frontend, Data, Documentation, and V2 Backend/Database layers while keeping Vercel deployment working from the repository root.

```text
dental/
├── AGENTS.md                  # Global & project AI rules + locked Navy & Light Sky tokens
├── package.json               # Next.js 15 + React 19 + Tailwind v4 + Framer Motion
├── public/                    # Static brand & 3D assets
│   ├── dentalskill-logo.jpg   # Official DentalSkill AI circular emblem
│   └── holo-tooth.jpg         # 3D holographic wireframe molar scan asset
│
├── src/                       # FRONTEND APPLICATION (Next.js App Router)
│   ├── app/                   # Pages & Routes
│   │   ├── page.tsx           # Minimal Login + QR Camera Scanner (V2 flag: ENABLE_DAILY_RESUME)
│   │   ├── login/             # Login alias route
│   │   ├── student/           # Student Portal (exam, result, dashboard, history, wrong-answers, profile, stages)
│   │   ├── device/            # 3D Holographic Scanner & Bar Chart (V2 flag: ENABLE_MULTI_DAY_EXAMS)
│   │   ├── doctor/            # Doctor-in-the-Loop Portal & Question Bank
│   │   └── admin/             # Admin Exam Control & Audit Logs
│   ├── components/            # Reusable UI Components (AppShell, BrandLogo, MotionPrimitives, QrLoginModal, StepGuard)
│   ├── context/               # Client State & V2 Archive Flags (AppContext.tsx)
│   ├── data/                  # V1 Mock Data Layer (mockData.ts)
│   └── lib/                   # Bilingual i18n Dictionary (i18n.ts)
│
├── backend/                   # BACKEND LAYER (Reserved for V2 API & Auth)
│   └── README.md
│
├── database/                  # DATABASE LAYER (Reserved for V2 PostgreSQL/Neon Schema)
│   └── README.md
│
└── docs/                      # Documentation, Specs & Presentation Assets
    ├── SPEC.md                # Unified V1 & V2 Specification
    ├── PLAN.md                # Phase Roadmap & Locked V2 Doctor-Controlled Workflow
    ├── DentalSkill_AI_Deck.pptx
    ├── DentalSkill_AI_Executive_Report.pdf
    └── DentalSkill_AI_Complete_Guide_v2.pdf
```

## Archived V2 Features (Intact & Ready)
1. **`ENABLE_DAILY_RESUME` (`src/app/page.tsx`)** — Smart Day 1 → Day 2 → Day 3 login routing controlled by Doctor unlocks.
2. **`ENABLE_MULTI_DAY_EXAMS` (`src/context/AppContext.tsx`, `src/app/device/page.tsx`)** — 3 different practical exams across 3 days with `75%` average threshold.
