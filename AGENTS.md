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

## 3. UI/UX & Brand Identity
- **Visual DNA:** Clean Porcelain/White (`#F4F7FA`), Deep Navy (`#0B2545`), Medical Blue/Cyan (`#0284C7` / `#0EA5E9`), and Dark Slate (`#0A192F`) for device/inspector views.
- **Typography:** `Dubai` (or `Cairo` / `IBM Plex Sans Arabic`) for Arabic + clean sans-serif for English labels.
- **RTL & Accessibility:** Use CSS Logical Properties (`margin-inline-start`, `padding-inline-end`) for seamless Arabic RTL + English support. Design **Mobile-First** (`375px+`) and cover all 4 UI states: Data, Loading (Skeleton), Empty, and Error.

## 4. Strict Engineering & Security Boundaries
1. **Zero Hardcoded Secrets:** Never write API keys, tokens, passwords, or DB URLs in source files. Use `.env` (gitignored) and environment variables.
2. **Server-Side Authority:** Never trust client-side checks alone. Enforce authentication, RBAC (`Student`, `Doctor/Instructor`, `Admin`, `Super Admin`), stage-gating, and exam grading strictly on the backend. Never send MCQ answer keys to the client.
3. **XSS & Injection Prevention:** Never use `innerHTML` with user/API data. Always use parameterized DB queries.
4. **Scope & Design Integrity:** Never alter the approved header, navigation, or design tokens without explicit user permission.
5. **Verification Before Commit:** Run tests, type-checking, and linting before every commit/push.
6. **Git Discipline:** Never run `git push`, `merge`, `rebase`, or destructive DB commands without explicit user approval.
