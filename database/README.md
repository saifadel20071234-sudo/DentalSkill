# Database & Data Layer (V2 — Planned)

> This folder is reserved for **PostgreSQL (Neon) schemas, migrations, and seed scripts** in V2.
> In V1, structured mock datasets live in `src/data/mockData.ts`.

## Planned Core Tables (V2)
- `users` (`id`, `university_id`, `role`, `password_hash`, `qr_token`, `created_at`)
- `exams` (`id`, `title`, `type`, `status`, `unlock_order`, `window_start`, `window_end`)
- `mcq_questions` (`id`, `topic`, `question_en`, `options`, `correct_index`, `source`)
- `mcq_submissions` (`id`, `student_id`, `exam_id`, `score_pct`, `submitted_at`)
- `practical_scans` (`id`, `student_id`, `day_num`, `tooth_name`, `dimensions`, `landmarks`, `occlusion`, `surface`, `rmse_mm`, `score_pct`, `doctor_status`, `doctor_note`)
- `audit_logs` (`id`, `actor_id`, `action`, `target`, `detail`, `created_at`)
