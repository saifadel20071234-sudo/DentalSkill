# Backend Layer (V2 — Planned)

> This folder is reserved for the **V2 Server-Side API & Security Engine** (FastAPI / Next.js Route Handlers).
> Currently, V1 runs purely as an interactive frontend using `src/data/mockData.ts`.

## Planned V2 Responsibilities
- **Auth & RBAC:** University ID / QR token verification, `Argon2id` password hashing, `HttpOnly` sessions, and role enforcement (`Student`, `Doctor`, `Admin`, `Super Admin`).
- **Server-Side Grading:** MCQ grading without sending answer keys to the browser.
- **Doctor-Controlled 3-Day Exam Unlock:** Enforce Day 1 → Day 2 → Day 3 progression from the database (`ENABLE_DAILY_RESUME` & `ENABLE_MULTI_DAY_EXAMS`).
- **Device Ingestion API:** Receive 3D tooth scan scores & `RMSE` values with `Idempotency-Key` protection.
- **Audit Logging:** Immutable logging of every Doctor approval, re-evaluation request, and Admin action.
