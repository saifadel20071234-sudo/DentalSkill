export interface StageItem {
  id: number;
  code: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  status: "passed" | "available" | "in_progress" | "locked";
  score?: number;
  minRequired: number;
  href: string;
}

export interface McqQuestion {
  id: string;
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
  questionAr: string;
  questionEn: string;
  options: string[];
  correctIndex: number;
  explanationAr: string;
  explanationEn: string;
  source: string;
}

export interface StudentRecord {
  id: string;
  nameAr: string;
  nameEn: string;
  group: string;
  year: string;
  cumulativeRate: number;
  gpa: number;
  stage: string;
  latestCarvingScore: number;
  criteria: {
    shape: number;
    cusp: number;
    surface: number;
    occlusion: number;
  };
  aiFlagAr: string;
  aiFlagEn: string;
  status: "pending" | "approved" | "reeval";
  doctorNote?: string;
}

export interface AttemptHistoryItem {
  id: string;
  date: string;
  type: "MCQ" | "Carving";
  titleAr: string;
  titleEn: string;
  score: number;
  noteAr: string;
  noteEn: string;
}

export interface ExamControlItem {
  id: string;
  titleAr: string;
  titleEn: string;
  scope: string;
  status: "Draft" | "Scheduled" | "Open" | "Closed" | "Archived";
  window: string;
  extraAttemptsGranted: number;
}

export interface AuditLogItem {
  id: string;
  timestamp: string;
  actor: string;
  role: "Admin" | "Doctor" | "Super Admin";
  action: string;
  target: string;
  detail: string;
}

export const DEMO_STUDENT = {
  id: "2024189",
  nameAr: "سارة أحمد محمود",
  nameEn: "Sara Ahmed Mahmoud",
  universityAr: "جامعة كفر الشيخ — كلية طب الأسنان",
  universityEn: "Kafrelsheikh University — Faculty of Dentistry",
  department: "Dental Anatomy",
  yearAr: "الفرقة الأولى",
  yearEn: "Year 1",
  email: "sara.2024189@dental.edu.eg",
  cardStatus: "Active",
  cumulativeRate: 3.42,
  weightedGpa: 3.68,
  mcqMastery: 88,
  completedExams: 6,
};

export const STAGES: StageItem[] = [
  {
    id: 1,
    code: "Stage 1",
    titleAr: "التشريح الأساسي واختبار التأسيس",
    titleEn: "Dental Anatomy Foundation & Quiz",
    descAr: "فهم أشكال الأسنان وأسطحها واجتياز اختبار الـ MCQ التأسيسي.",
    descEn: "Master tooth morphology and surfaces via the foundational MCQ quiz.",
    status: "passed",
    score: 90,
    minRequired: 2.5,
    href: "/student/exam",
  },
  {
    id: 2,
    code: "Stage 2",
    titleAr: "التدريب العملي: Maxillary First Molar",
    titleEn: "Practical Carving: Maxillary First Molar",
    descAr: "نحت السن بالشمع مع تحليل الكاميرا الذكية وماسح الـ 3D وملاحظات فورية.",
    descEn: "Wax carving guided by Smart Camera, 3D Scanner, and instant error alerts.",
    status: "in_progress",
    score: 84,
    minRequired: 2.5,
    href: "/device",
  },
  {
    id: 3,
    code: "Stage 3",
    titleAr: "التقييم النهائي والتأهيل للامتحان",
    titleEn: "Final Assessment & Exam Eligibility",
    descAr: "تفتح تلقائياً عند اجتياز Stage 2 بمعدل تراكمي ≥ 2.5.",
    descEn: "Unlocks automatically upon passing Stage 2 with cumulative rate ≥ 2.5.",
    status: "locked",
    minRequired: 2.5,
    href: "/student/stages",
  },
];

export const MCQ_QUESTIONS: McqQuestion[] = [
  {
    id: "Q-101",
    topic: "Maxillary First Molar",
    difficulty: "Easy",
    questionAr: "أي من الـ Cusps التالية يُعد الأكبر حجماً والأكثر بروزاً في الـ Maxillary First Molar؟",
    questionEn: "Which cusp is the largest and most prominent on the Maxillary First Molar?",
    options: ["Distobuccal Cusp", "Mesiolingual Cusp", "Distolingual Cusp", "Cusp of Carabelli"],
    correctIndex: 1,
    explanationAr: "الـ Mesiolingual Cusp هو الأكبر حجماً والأطول، ويمثل القاعدة الرئيسية للـ Oblique Ridge.",
    explanationEn: "The Mesiolingual cusp is the largest and forms the primary bulk of the oblique ridge.",
    source: "Wheeler's Dental Anatomy, Ch. 11",
  },
  {
    id: "Q-102",
    topic: "Dental Surfaces",
    difficulty: "Easy",
    questionAr: "ما اسم الحافة التشريحية المائلة التي تربط الـ Mesiolingual بالـ Distobuccal Cusp؟",
    questionEn: "What is the ridge connecting the Mesiolingual and Distobuccal cusps called?",
    options: ["Transverse Ridge", "Oblique Ridge", "Marginal Ridge", "Labial Ridge"],
    correctIndex: 1,
    explanationAr: "الـ Oblique Ridge سمة تشريحية مميزة لـ Maxillary Molars.",
    explanationEn: "The Oblique Ridge is a hallmark anatomical feature of maxillary molars.",
    source: "Wheeler's Dental Anatomy, Ch. 11",
  },
  {
    id: "Q-103",
    topic: "Occlusion & Grooves",
    difficulty: "Medium",
    questionAr: "ما موقع الـ Cusp of Carabelli في الـ Maxillary First Molar؟",
    questionEn: "Where is the Cusp of Carabelli located on the Maxillary First Molar?",
    options: [
      "Lingual surface of Mesiolingual cusp",
      "Buccal surface of Mesiobuccal cusp",
      "Distal surface of Distolingual cusp",
      "Mesial marginal ridge",
    ],
    correctIndex: 0,
    explanationAr: "يقع الـ Cusp of Carabelli على السطح اللساني (Lingual) للحدبة الـ Mesiolingual.",
    explanationEn: "It is a non-functional fifth cusp found on the lingual surface of the mesiolingual cusp.",
    source: "Woelfel's Dental Anatomy, Ch. 6",
  },
  {
    id: "Q-104",
    topic: "Root Morphology",
    difficulty: "Medium",
    questionAr: "كم عدد جذور الـ Maxillary First Molar وأيها الأطول؟",
    questionEn: "How many roots does the Maxillary First Molar have and which is the longest?",
    options: [
      "2 roots — Mesial longest",
      "3 roots — Palatal (Lingual) longest",
      "3 roots — Distobuccal longest",
      "4 roots — Palatal longest",
    ],
    correctIndex: 1,
    explanationAr: "له 3 جذور (Mesiobuccal, Distobuccal, Palatal) والجذر الـ Palatal هو الأطول والأكثر تباعداً.",
    explanationEn: "It has 3 roots; the palatal root is the longest, widest, and most divergent.",
    source: "Wheeler's Dental Anatomy, Ch. 11",
  },
  {
    id: "Q-105",
    topic: "Carving Criteria",
    difficulty: "Hard",
    questionAr: "في نموذج التقييم التجريبي، ما الوزن المقترح لمعيار الدقة التشريحية (Anatomical Accuracy)؟",
    questionEn: "In the proposed evaluation rubric, what is the experimental weight for Anatomical Accuracy?",
    options: ["15%", "25%", "35%", "50%"],
    correctIndex: 2,
    explanationAr: "الدقة التشريحية تمثل 35% كأعلى وزن مقترح، يليها الشكل والنسب 25%.",
    explanationEn: "Anatomical Accuracy carries 35% in the proposed rubric, followed by Shape & Proportions at 25%.",
    source: "DentalSkill AI Faculty Rubric Draft",
  },
];

export const WRONG_ANSWERS = [
  {
    id: "W-1",
    topic: "Occlusion & Grooves",
    questionAr: "ما موقع الـ Cusp of Carabelli؟",
    questionEn: "Location of Cusp of Carabelli?",
    yourAnswer: "Buccal surface of Mesiobuccal cusp",
    correctAnswer: "Lingual surface of Mesiolingual cusp",
    source: "Woelfel's Dental Anatomy, Ch. 6",
    date: "2026-12-16",
  },
  {
    id: "W-2",
    topic: "Tooth Numbering",
    questionAr: "ما رقم الـ Upper Right First Molar بنظام FDI؟",
    questionEn: "FDI number for Upper Right First Molar?",
    yourAnswer: "26",
    correctAnswer: "16",
    source: "ISO 3950 FDI Standard",
    date: "2026-12-14",
  },
  {
    id: "W-3",
    topic: "Carving Landmarks",
    questionAr: "أي أخدود يفصل الـ Oblique Ridge عن الـ Distolingual Cusp؟",
    questionEn: "Which groove separates the oblique ridge from the distolingual cusp?",
    yourAnswer: "Central Groove",
    correctAnswer: "Distal Oblique Groove",
    source: "Wheeler's Dental Anatomy, Ch. 11",
    date: "2026-12-12",
  },
];

export const ATTEMPT_HISTORY: AttemptHistoryItem[] = [
  {
    id: "A-104",
    date: "2026-12-20",
    type: "Carving",
    titleAr: "محاولة نحت #3 — Maxillary First Molar",
    titleEn: "Carving Attempt #3 — Maxillary First Molar",
    score: 92,
    noteAr: "تحسن ممتاز في الـ Surface والـ Occlusion بعد تصحيح تنبيه الـ Central Groove.",
    noteEn: "Strong improvement in Surface and Occlusion after fixing Central Groove alert.",
  },
  {
    id: "A-103",
    date: "2026-12-17",
    type: "Carving",
    titleAr: "محاولة نحت #2 — Maxillary First Molar",
    titleEn: "Carving Attempt #2 — Maxillary First Molar",
    score: 79,
    noteAr: "تنبيه فوري: حدبة Mesiolingual تحتاج تحديداً أوضح من جهة البروز.",
    noteEn: "Alert: Mesiolingual cusp requires sharper prominence definition.",
  },
  {
    id: "A-102",
    date: "2026-12-15",
    type: "MCQ",
    titleAr: "اختبار تأسيسي — Stage 1 MCQ",
    titleEn: "Foundation Quiz — Stage 1 MCQ",
    score: 90,
    noteAr: "اجتياز Stage 1 وفتح مرحلة التدريب العملي Stage 2 تلقائياً.",
    noteEn: "Passed Stage 1; Stage 2 practical carving unlocked automatically.",
  },
  {
    id: "A-101",
    date: "2026-12-11",
    type: "Carving",
    titleAr: "محاولة نحت #1 — تشخيص مبدئي",
    titleEn: "Carving Attempt #1 — Initial Baseline",
    score: 65,
    noteAr: "تقييم مبدئي للنسب العامة قبل مراجعة النموذج المرجعي ثلاثي الأبعاد.",
    noteEn: "Baseline proportion check prior to 3D reference alignment.",
  },
];

export const INITIAL_STUDENTS: StudentRecord[] = [
  {
    id: "2024189",
    nameAr: "سارة أحمد محمود",
    nameEn: "Sara Ahmed Mahmoud",
    group: "Lab B",
    year: "Year 1",
    cumulativeRate: 3.42,
    gpa: 3.68,
    stage: "Stage 2",
    latestCarvingScore: 92,
    criteria: { shape: 90, cusp: 84, surface: 95, occlusion: 91 },
    aiFlagAr: "توافق تشريحي عالٍ مع النموذج المرجعي",
    aiFlagEn: "High anatomical match with 3D reference",
    status: "pending",
  },
  {
    id: "2024214",
    nameAr: "عمر خالد إبراهيم",
    nameEn: "Omar Khaled Ibrahim",
    group: "Lab B",
    year: "Year 1",
    cumulativeRate: 2.35,
    gpa: 2.40,
    stage: "Stage 2",
    latestCarvingScore: 64,
    criteria: { shape: 68, cusp: 55, surface: 70, occlusion: 62 },
    aiFlagAr: "أقل من 2.5 — غير مؤهل حالياً للامتحان النهائي",
    aiFlagEn: "Below 2.5 — Currently ineligible for final exam",
    status: "pending",
  },
  {
    id: "2024156",
    nameAr: "مريم حسن علي",
    nameEn: "Mariam Hassan Ali",
    group: "Lab A",
    year: "Year 1",
    cumulativeRate: 3.75,
    gpa: 3.85,
    stage: "Stage 3",
    latestCarvingScore: 95,
    criteria: { shape: 96, cusp: 93, surface: 97, occlusion: 94 },
    aiFlagAr: "أداء ممتاز — جاهزة للتقييم النهائي",
    aiFlagEn: "Excellent performance — Ready for final stage",
    status: "approved",
    doctorNote: "ممتازة في تحديد الـ Oblique Ridge وتناسق السطح.",
  },
  {
    id: "2024203",
    nameAr: "يوسف طارق سعد",
    nameEn: "Youssef Tarek Saad",
    group: "Lab A",
    year: "Year 1",
    cumulativeRate: 2.88,
    gpa: 3.05,
    stage: "Stage 2",
    latestCarvingScore: 78,
    criteria: { shape: 80, cusp: 72, surface: 82, occlusion: 77 },
    aiFlagAr: "يحتاج تعميق الـ Central Groove",
    aiFlagEn: "Needs deeper Central Groove definition",
    status: "reeval",
    doctorNote: "يرجى إعادة تصوير العينة بعد تعديل عمق الأخدود المركزي.",
  },
];

export const INITIAL_EXAMS: ExamControlItem[] = [
  {
    id: "EX-01",
    titleAr: "اختبار التأسيس — Stage 1 MCQ",
    titleEn: "Stage 1 Foundation MCQ",
    scope: "Year 1 — All Groups",
    status: "Open",
    window: "2026-12-20 09:00 → 2026-12-25 23:59",
    extraAttemptsGranted: 2,
  },
  {
    id: "EX-02",
    titleAr: "تقييم النحت العملي — Maxillary 1st Molar",
    titleEn: "Practical Carving — Maxillary 1st Molar",
    scope: "Year 1 — Lab A & B",
    status: "Scheduled",
    window: "2026-12-28 10:00 → 2026-12-28 13:00",
    extraAttemptsGranted: 0,
  },
  {
    id: "EX-03",
    titleAr: "اختبار الميدتيرم التجريبي",
    titleEn: "Dental Anatomy Practice Midterm",
    scope: "Year 1 — Group C",
    status: "Closed",
    window: "2026-12-10 09:00 → 2026-12-12 20:00",
    extraAttemptsGranted: 5,
  },
];

export const INITIAL_AUDIT_LOGS: AuditLogItem[] = [
  {
    id: "LOG-901",
    timestamp: "2026-12-20 14:22",
    actor: "Dr. Kareem Mansour",
    role: "Doctor",
    action: "APPROVE_CARVING",
    target: "Student #2024156",
    detail: "Approved Stage 2 carving score (95%) with note.",
  },
  {
    id: "LOG-900",
    timestamp: "2026-12-20 11:05",
    actor: "System Admin",
    role: "Admin",
    action: "GRANT_EXTRA_ATTEMPT",
    target: "EX-01 / #2024214",
    detail: "Granted 1 extra attempt per department policy.",
  },
  {
    id: "LOG-899",
    timestamp: "2026-12-19 18:40",
    actor: "Super Admin",
    role: "Super Admin",
    action: "OPEN_EXAM",
    target: "EX-01",
    detail: "Exam status changed from Scheduled → Open.",
  },
];
