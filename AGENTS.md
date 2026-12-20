# AGENTS.md — DentalSkill AI Platform

> Master rules and context contract for AI agents working on **DentalSkill AI**.
> Keep this file concise, accurate, and updated whenever architecture or constraints change.

## 1. Project Overview
- **Project Name:** DentalSkill AI (*Train • Evaluate • Excel*)
- **Goal:** Web platform & practical dental anatomy training ecosystem combining MCQ assessments, strict stage-gating, weighted GPA/cumulative training rate tracking (minimum `2.5`), Computer Vision tooth carving evaluation, and Faculty oversight (**Doctor-in-the-Loop**).
- **Repository:** `https://github.com/saifadel20071234-sudo/DentalSkill.git`

## 2. Tech Stack (To Be Finalized in Phase 2)
- **Current Status:** Phase 0/1 (Setup & Specification).
- **Proposed Options:**
  - *Frontend:* Next.js (React + TypeScript + Tailwind CSS) or React Web App.
  - *Backend / API:* FastAPI / Django REST Framework / Next.js API Routes.
  - *Database:* PostgreSQL (Cloud-hosted with connection pooling, e.g., Neon).
- *Rule:* Do not install packages or scaffold code until Phase 1 (Specs) and Phase 2 (Architecture) are approved.

## 3. UI/UX & Brand Identity (Locked — Navy & Light Sky + Slim Icon Rail)
- **Theme:** `12. Navy & Light Sky (#0B2545 + #38BDF8)` + Dark Navy-Slate (`#0A192F`) for `/device` 4-screen hardware simulator.
- **Color Tokens:**
  - Background: `#EEF6FC` (Soft Sky Porcelain) | Card: `#FFFFFF` | Border: `#BAE6FD`
  - Rail / Authority Navy: `#0B2545` | Primary Action (Sky Blue): `#0EA5E9` | Accent (Light Sky): `#38BDF8`
  - Soft Chip: `#E0F2FE` (Text `#0369A1`)
  - Device Screen: `#0A192F` / `#07111F` | Device Glow Cyan: `#22D3EE`
  - Success: `#059669` | Warning: `#D97706` | Error: `#DC2626`
  - Radius: `8px` (`rounded-lg`)
- **Layout:** `02. Slim Icon Rail` — 64px `#0B2545` slim vertical icon rail (desktop) + mobile bottom/drawer nav + minimal top bar (`Demo Role Switcher`, `AR / EN` toggle) + wide modular workspace.
- **Typography:** `Alexandria` (Arabic RTL primary with English medical terms) + `Inter` (English mode / labels) via `next/font/google`, `tabular-nums` for all scores & GPA.
- **RTL & Accessibility:** Use CSS Logical Properties (`ms-`, `me-`, `ps-`, `pe-`) for seamless `AR` (RTL) ↔ `EN` (LTR) switching. Design **Mobile-First** (`375px+`) and cover all 4 UI states: Data, Loading (Skeleton), Empty, and Error.

## 4. Strict Engineering & Security Boundaries
1. **Zero Hardcoded Secrets:** Never write API keys, tokens, passwords, or DB URLs in source files. Use `.env` (gitignored) and environment variables.
2. **Server-Side Authority:** Never trust client-side checks alone. Enforce authentication, RBAC (`Student`, `Doctor/Instructor`, `Admin`, `Super Admin`), stage-gating, and exam grading strictly on the backend. Never send MCQ answer keys to the client.
3. **XSS & Injection Prevention:** Never use `innerHTML` with user/API data. Always use parameterized DB queries.
4. **Scope & Design Integrity:** Never alter the approved header, navigation, or design tokens without explicit user permission.
5. **Verification Before Commit:** Run tests, type-checking, and linting before every commit/push.
6. **Git Discipline:** Never run `force push`, `merge`, `rebase`, or destructive DB commands without explicit user approval. Standard verified `commit` + `push` to `origin/main` is pre-approved by the user for fast Vercel preview updates.
7. **Always Ask on Taste & Multi-Option Choices:** Whenever a decision involves multiple valid options or personal taste (layout, visual style, component variants, UX flows), always present the choices and ask the user before implementing.
