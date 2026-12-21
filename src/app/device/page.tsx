"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  CalendarDays,
  CheckCircle2,
  CreditCard,
  Lock,
  RotateCcw,
  ScanLine,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { StepGuard } from "@/components/StepGuard";
import { AnimatedBar, AnimatedHeading, CountUpNumber } from "@/components/MotionPrimitives";
import { DeviceAttemptRecord, useApp } from "@/context/AppContext";
import { DEMO_STUDENT } from "@/data/mockData";

const PASS_THRESHOLD = 75;
const RMSE_TOLERANCE_MM = 0.4;

const PRACTICAL_EXAMS: {
  attempt: 1 | 2 | 3;
  dayLabelAr: string;
  dayLabelEn: string;
  toothName: string;
  toothAr: string;
  landmarksEn: string;
  landmarksAr: string;
}[] = [
  {
    attempt: 1,
    dayLabelAr: "اليوم 1 — الامتحان 1",
    dayLabelEn: "Day 1 — Exam 1",
    toothName: "Maxillary Central Incisor",
    toothAr: "القاطع العلوي الأوسط",
    landmarksEn: "Cingulum • Lingual Fossa • Marginal Ridges • Incisal Edge",
    landmarksAr: "Cingulum • Lingual Fossa • الحواف الجانبية • حافة القاطع",
  },
  {
    attempt: 2,
    dayLabelAr: "اليوم 2 — الامتحان 2",
    dayLabelEn: "Day 2 — Exam 2",
    toothName: "Maxillary First Premolar",
    toothAr: "الضاحك العلوي الأول",
    landmarksEn: "Buccal/Lingual Cusps • Triangular Ridges • Central Groove",
    landmarksAr: "الحدبتان • الحواف المثلثة • الأخدود المركزي",
  },
  {
    attempt: 3,
    dayLabelAr: "اليوم 3 — الامتحان 3",
    dayLabelEn: "Day 3 — Exam 3",
    toothName: "Maxillary First Molar",
    toothAr: "الضرس العلوي الأول",
    landmarksEn: "4 Cusps • Cusp of Carabelli • Oblique Ridge • 3 Roots",
    landmarksAr: "الـ 4 حدبات • Cusp of Carabelli • Oblique Ridge • 3 جذور",
  },
];

function buildSimulatedExam(
  examMeta: (typeof PRACTICAL_EXAMS)[number],
  outcome: "pass" | "fail"
): DeviceAttemptRecord {
  if (outcome === "pass") {
    const score = examMeta.attempt === 1 ? 82 : examMeta.attempt === 2 ? 78 : 85;
    const dimensions = Math.min(96, score + 4);
    const landmarks = Math.max(75, score - 2);
    const occlusion = score;
    const surface = Math.min(95, score + 5);
    const rmseMm = examMeta.attempt === 1 ? 0.28 : examMeta.attempt === 2 ? 0.34 : 0.24;
    return {
      attempt: examMeta.attempt,
      dayLabelAr: examMeta.dayLabelAr,
      dayLabelEn: examMeta.dayLabelEn,
      toothName: examMeta.toothName,
      threshold: PASS_THRESHOLD,
      score,
      passed: true,
      shape: dimensions,
      cusp: landmarks,
      occlusion,
      surface,
      rmseMm,
      tipAr: `تم تسجيل نتيجة ${examMeta.dayLabelAr} (${score}%) بنجاح — RMSE: ${rmseMm} mm ضمن هامش السماح (±${RMSE_TOLERANCE_MM.toFixed(2)} mm).`,
      tipEn: `Recorded ${examMeta.dayLabelEn} (${score}%) — RMSE ${rmseMm} mm within ±${RMSE_TOLERANCE_MM.toFixed(2)} mm tolerance.`,
    };
  }

  const score = examMeta.attempt === 1 ? 66 : examMeta.attempt === 2 ? 64 : 62;
  const rmseMm = examMeta.attempt === 1 ? 0.58 : examMeta.attempt === 2 ? 0.62 : 0.67;
  const tips = {
    1: {
      ar: "حافة القاطع (Incisal Edge) تحتاج توازناً أدق مقارنة بالنموذج المرجعي (RMSE أعلى من 0.40 mm).",
      en: "Incisal edge alignment deviates beyond the ±0.40 mm 3D reference tolerance.",
    },
    2: {
      ar: "الفارق بين الحدبة الشدقية واللسانية أقل من المطلوب في الضاحك الأول.",
      en: "Height difference between buccal and lingual cusps falls outside reference tolerance.",
    },
    3: {
      ar: "الحدبة الـ Mesiolingual وعمق الأخدود المركزي يحتاجان دقة أعلى في الضرس الأول.",
      en: "Mesiolingual cusp and Central Groove depth require sharper anatomical definition.",
    },
  }[examMeta.attempt];

  return {
    attempt: examMeta.attempt,
    dayLabelAr: examMeta.dayLabelAr,
    dayLabelEn: examMeta.dayLabelEn,
    toothName: examMeta.toothName,
    threshold: PASS_THRESHOLD,
    score,
    passed: false,
    shape: score + 6,
    cusp: score - 6,
    occlusion: score - 2,
    surface: score + 4,
    rmseMm,
    tipAr: tips.ar,
    tipEn: tips.en,
  };
}

function barColor(val: number | null, fallback: string) {
  if (val === null) return fallback;
  if (val >= 75) return "#34D399";
  if (val >= 65) return "#FBBF24";
  return "#F87171";
}

export default function DeviceSimulatorPage() {
  const {
    locale,
    authRole,
    deviceAttempts,
    deviceStatus,
    recordDeviceAttempt,
    resetDeviceAttempts,
  } = useApp();
  const isAr = locale === "ar";
  const reduce = useReducedMotion();

  const [scanning, setScanning] = useState(false);
  const [simOutcome, setSimOutcome] = useState<"pass" | "fail">("pass");
  const [lastShown, setLastShown] = useState<DeviceAttemptRecord | null>(null);
  const [showCardModal, setShowCardModal] = useState(false);
  const [confirmedStart, setConfirmedStart] = useState(false);

  useEffect(() => {
    if (deviceAttempts.length >= 3) {
      setConfirmedStart(true);
    }
    if (deviceAttempts.length > 0 && !lastShown) {
      setLastShown(deviceAttempts[deviceAttempts.length - 1]);
    }
  }, [deviceAttempts, lastShown]);

  const currentExamNum = Math.min(3, deviceAttempts.length + 1) as 1 | 2 | 3;
  const currentExam = PRACTICAL_EXAMS[currentExamNum - 1];
  const isFinished = deviceAttempts.length >= 3 && (deviceStatus === "passed" || deviceStatus === "locked");
  const activeResult = lastShown ?? deviceAttempts[deviceAttempts.length - 1] ?? null;

  const avgScore =
    deviceAttempts.length > 0
      ? Math.round(deviceAttempts.reduce((sum, a) => sum + a.score, 0) / deviceAttempts.length)
      : null;

  const handleScanTooth = () => {
    if (scanning || isFinished) return;
    setScanning(true);
    window.setTimeout(() => {
      const record = buildSimulatedExam(currentExam, simOutcome);
      recordDeviceAttempt(record);
      setLastShown(record);
      setScanning(false);
    }, 1250);
  };

  const handleReset = () => {
    resetDeviceAttempts();
    setLastShown(null);
    setSimOutcome("pass");
  };

  const criteriaList = [
    {
      key: "dimensions",
      label: "Dimensions & CEJ",
      sub: isAr ? "الأبعاد وخط العنق (25%)" : "Proportions & Cervical Line (25%)",
      val: activeResult?.shape ?? null,
      fallback: "#38BDF8",
      weight: 25,
    },
    {
      key: "landmarks",
      label: "Anatomical Landmarks",
      sub: isAr ? "المعالم التشريحية (35%)" : "Tooth-Specific Landmarks (35%)",
      val: activeResult?.cusp ?? null,
      fallback: "#FBBF24",
      weight: 35,
    },
    {
      key: "occlusion",
      label: "Occlusion & Alignment",
      sub: isAr ? "الإطباق والمحاذاة (25%)" : "Contacts & Alignment (25%)",
      val: activeResult?.occlusion ?? null,
      fallback: "#22D3EE",
      weight: 25,
    },
    {
      key: "surface",
      label: "Surface Finish",
      sub: isAr ? "نعومة وتشطيب السطح (15%)" : "Polish & Smoothness (15%)",
      val: activeResult?.surface ?? null,
      fallback: "#34D399",
      weight: 15,
    },
  ];

  const activeRmse = activeResult?.rmseMm ?? null;
  const rmseOk = activeRmse !== null ? activeRmse <= RMSE_TOLERANCE_MM : null;

  return (
    <AppShell>
      <StepGuard allowedRoles={["student", "doctor", "admin"]} requireStep="examDone">
        {!confirmedStart && authRole === "student" ? (
          <div className="min-h-[calc(100vh-145px)] flex items-center justify-center">
            <div
              className="w-full max-w-2xl rounded-2xl border border-[#1E3A5F] text-white p-8 sm:p-12 text-center space-y-6 shadow-2xl"
              style={{
                background:
                  "radial-gradient(circle at 50% 0%, rgba(14,165,233,0.28), rgba(7,17,31,0) 62%), linear-gradient(180deg, #091B33 0%, #050E1C 100%)",
              }}
            >
              <div className="w-20 h-20 rounded-2xl bg-[#133563] border border-[#22D3EE]/50 shadow-[0_0_40px_rgba(34,211,238,0.25)] mx-auto flex items-center justify-center text-[#22D3EE]">
                <ScanLine className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <div className="text-xs font-extrabold text-[#38BDF8] tracking-wide" dir="ltr">
                  Dental Skill AI • {currentExam.dayLabelEn}
                </div>
                <AnimatedHeading
                  text={isAr ? "تأكيد بدء الامتحان العملي" : "Confirm Practical Exam"}
                  className="text-2xl sm:text-3xl font-extrabold text-white"
                />
              </div>

              {/* Show ONLY the current open exam */}
              <div className="max-w-sm mx-auto rounded-xl bg-[#0B192E]/90 border border-[#22D3EE]/45 p-5 space-y-1.5">
                <div className="text-sm font-extrabold text-[#38BDF8]">
                  {isAr ? currentExam.dayLabelAr : currentExam.dayLabelEn}
                </div>
                <div className="text-base font-extrabold text-white" dir="ltr">
                  {currentExam.toothName}
                </div>
                <div className="text-xs text-[#94A3B8]">
                  {isAr ? currentExam.toothAr : "Post-Carving 3D Evaluation"}
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <p className="text-xs sm:text-sm font-semibold text-[#BAE6FD]">
                  {isAr
                    ? "تأكد من وضع السن في المكان المناسب داخل الجهاز قبل البدء"
                    : "Make sure the carved tooth is placed in the designated slot before scanning"}
                </p>
                <div className="flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => setConfirmedStart(true)}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#22D3EE] to-[#0EA5E9] hover:from-[#38BDF8] hover:to-[#0284C7] text-[#061325] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-[0_10px_28px_rgba(14,165,233,0.35)] cursor-pointer transition"
                  >
                    <ScanLine className="w-4 h-4" />
                    <span>{isAr ? "تأكيد الفحص" : "Confirm Scan"}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
        <div
          className="relative overflow-hidden rounded-2xl border border-[#1E3A5F] text-white shadow-2xl min-h-[calc(100vh-145px)] flex flex-col justify-between p-4 sm:p-8 space-y-5"
          style={{
            background:
              "radial-gradient(ellipse at 50% 38%, rgba(14,165,233,0.28), rgba(7,17,31,0) 58%), linear-gradient(180deg, #06101E 0%, #091B33 52%, #040B15 100%)",
          }}
        >
          {/* Top Studio Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 relative z-10">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-wide text-[#38BDF8]" dir="ltr">
                <span className="w-2 h-2 rounded-full bg-[#22D3EE] shadow-[0_0_10px_#22D3EE]" />
                <span>DENTALSKILL AI • WHEELER&apos;S 3D EVALUATION STUDIO</span>
              </div>
              <AnimatedHeading
                text={isAr ? "تقييم الـ 3 امتحانات العملية (على 3 أيام)" : "3 Practical Exams Studio (Across 3 Days)"}
                className="text-2xl sm:text-3xl font-extrabold text-white"
              />
              <p className="text-xs text-[#94A3B8]">
                {isAr
                  ? `فحص رقمي وفق معايير Wheeler's وهامش سماح ±${RMSE_TOLERANCE_MM.toFixed(2)} mm — القرار النهائي بالمتوسط العام (≥ ${PASS_THRESHOLD}%).`
                  : `3D evaluation based on Wheeler's criteria & ±${RMSE_TOLERANCE_MM.toFixed(2)} mm RMSE tolerance — final decision by average (≥ ${PASS_THRESHOLD}%).`}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="px-3.5 py-2 rounded-xl bg-[#0B192E]/85 border border-[#22D3EE]/35 text-xs font-extrabold tabular-nums">
                <span className="text-[#94A3B8]">{isAr ? "المتوسط: " : "Avg: "}</span>
                <span
                  className={
                    avgScore === null
                      ? "text-[#BAE6FD]"
                      : avgScore >= PASS_THRESHOLD
                        ? "text-[#34D399]"
                        : "text-[#F87171]"
                  }
                >
                  {avgScore !== null ? `${avgScore}%` : "—"} / {PASS_THRESHOLD}%
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowCardModal((v) => !v)}
                className="px-3.5 py-2 rounded-xl bg-[#0B192E]/85 border border-[#1E3A5F] hover:border-[#22D3EE]/60 text-xs font-bold text-[#BAE6FD] inline-flex items-center gap-1.5 cursor-pointer transition backdrop-blur"
              >
                <CreditCard className="w-3.5 h-3.5 text-[#22D3EE]" />
                <span>{isAr ? "بطاقة الطالب" : "Student Card"}</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-3.5 py-2 rounded-xl bg-[#0B192E]/85 border border-[#1E3A5F] hover:border-[#38BDF8]/60 text-xs font-bold text-[#E2E8F0] inline-flex items-center gap-1.5 cursor-pointer transition backdrop-blur"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isAr ? "إعادة الضبط" : "Reset"}</span>
              </button>
              <Link
                href="/doctor"
                className="px-3.5 py-2 rounded-xl bg-[#0B192E]/85 border border-[#1E3A5F] hover:border-[#38BDF8]/60 text-xs font-bold text-[#BAE6FD] transition backdrop-blur"
              >
                {isAr ? "لوحة الدكتور ↗" : "Doctor Portal ↗"}
              </Link>
            </div>
          </div>

          {/* Inline Student Card Strip */}
          {showCardModal && (
            <div className="relative z-10 p-4 rounded-xl bg-[#0B192E]/90 border border-[#22D3EE]/40 backdrop-blur grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <div className="text-[#94A3B8]">{isAr ? "اسم الطالب" : "Student Name"}</div>
                <div className="font-extrabold text-white mt-0.5">
                  {isAr ? DEMO_STUDENT.nameAr : DEMO_STUDENT.nameEn}
                </div>
              </div>
              <div>
                <div className="text-[#94A3B8]">{isAr ? "الرقم الجامعي" : "University ID"}</div>
                <div className="font-mono font-bold text-[#22D3EE] mt-0.5">{DEMO_STUDENT.id}</div>
              </div>
              <div>
                <div className="text-[#94A3B8]">{isAr ? "الامتحانات المكتملة" : "Completed Exams"}</div>
                <div className="font-extrabold text-[#34D399] tabular-nums mt-0.5">
                  {deviceAttempts.length} / 3
                </div>
              </div>
            </div>
          )}

          {/* Status Banner */}
          {activeResult && (
            <div
              className={`relative z-10 px-4 py-3 rounded-xl border backdrop-blur flex flex-wrap items-center justify-between gap-3 ${
                isFinished && deviceStatus === "passed"
                  ? "bg-[#064E3B]/75 border-[#10B981] text-[#D1FAE5]"
                  : isFinished && deviceStatus === "locked"
                    ? "bg-[#450A0A]/85 border-[#EF4444] text-[#FECACA]"
                    : "bg-[#112240]/85 border-[#38BDF8]/50 text-[#E0F2FE]"
              }`}
            >
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-extrabold">
                {isFinished && deviceStatus === "passed" ? (
                  <CheckCircle2 className="w-5 h-5 text-[#34D399] shrink-0" />
                ) : isFinished && deviceStatus === "locked" ? (
                  <Lock className="w-5 h-5 text-[#F87171] shrink-0" />
                ) : (
                  <CalendarDays className="w-5 h-5 text-[#38BDF8] shrink-0" />
                )}
                <span>
                  {isFinished && deviceStatus === "passed"
                    ? isAr
                      ? `القرار النهائي: ناجح عملي! المتوسط العام للـ 3 امتحانات ${avgScore}% (≥ ${PASS_THRESHOLD}%)`
                      : `Final Decision: Passed Practical! 3-Exam Average is ${avgScore}% (≥ ${PASS_THRESHOLD}%)`
                    : isFinished && deviceStatus === "locked"
                      ? isAr
                        ? `القرار النهائي: تم إغلاق العملي — المتوسط العام ${avgScore}% أقل من ${PASS_THRESHOLD}%. تواصل مع الدكتور أو الأدمن.`
                        : `Final Decision: Practical Locked — 3-Exam Average is ${avgScore}% (below ${PASS_THRESHOLD}%). Contact Doctor/Admin.`
                      : isAr
                        ? `تم حفظ نتيجة ${activeResult.dayLabelAr}: ${activeResult.score}% — أكمل باقي الامتحانات لإصدار القرار النهائي`
                        : `Saved ${activeResult.dayLabelEn}: ${activeResult.score}% — Complete remaining exams for final decision`}
                </span>
              </div>
              <span className="text-[11px] font-bold opacity-90">
                {isAr ? activeResult.tipAr : activeResult.tipEn}
              </span>
            </div>
          )}

          {/* Center Holographic Stage + 4 Scientific Criteria Cards */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center my-3 flex-1">
            {/* Start Side Criteria Cards */}
            <div className="lg:col-span-3 space-y-4 order-2 lg:order-1">
              {criteriaList.slice(0, 2).map((card) => (
                <div
                  key={card.key}
                  className="p-5 rounded-2xl bg-[#0B192E]/75 backdrop-blur-md border border-[#1E3A5F] shadow-xl space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold text-white" dir="ltr">
                        {card.label}
                      </div>
                      <div className="text-[11px] text-[#94A3B8]">{card.sub}</div>
                    </div>
                    <span
                      className="text-2xl font-extrabold tabular-nums shrink-0"
                      style={{ color: barColor(card.val, card.fallback) }}
                    >
                      {card.val !== null ? <CountUpNumber value={card.val} suffix="%" /> : "—"}
                    </span>
                  </div>
                  <AnimatedBar
                    percent={card.val ?? 0}
                    color={barColor(card.val, card.fallback)}
                    trackClassName="bg-[#132844]"
                    heightClassName="h-2"
                  />
                </div>
              ))}
            </div>

            {/* Central Holographic Ring + Laser Scanner Beam */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center order-1 lg:order-2 space-y-3.5">
              <div
                className={`relative w-60 h-60 sm:w-[304px] sm:h-[304px] rounded-full flex items-center justify-center overflow-hidden transition-all duration-500 ${
                  isFinished && deviceStatus === "passed"
                    ? "border-2 border-dashed border-[#10B981]/70 shadow-[0_0_80px_rgba(16,185,129,0.28),inset_0_0_50px_rgba(16,185,129,0.16)]"
                    : isFinished && deviceStatus === "locked"
                      ? "border-2 border-dashed border-[#EF4444]/70 shadow-[0_0_80px_rgba(239,68,68,0.25),inset_0_0_50px_rgba(239,68,68,0.14)]"
                      : "border-2 border-dashed border-[#22D3EE]/60 shadow-[0_0_80px_rgba(14,165,233,0.28),inset_0_0_55px_rgba(34,211,238,0.16)]"
                }`}
              >
                <div
                  className="absolute inset-4 rounded-full opacity-25 pointer-events-none"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(34,211,238,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.35) 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                />

                {/* Sweeping Laser Scan Beam */}
                {!(isFinished && deviceStatus === "locked") && (
                  <div
                    className={`absolute left-0 right-0 h-[3px] pointer-events-none z-20 ${
                      scanning ? "scan-beam-fast" : "scan-beam"
                    }`}
                    style={{
                      background:
                        isFinished && deviceStatus === "passed"
                          ? "linear-gradient(90deg, transparent, #34D399, transparent)"
                          : "linear-gradient(90deg, transparent, #22D3EE, transparent)",
                      boxShadow:
                        isFinished && deviceStatus === "passed"
                          ? "0 0 18px #34D399, 0 0 36px rgba(52,211,153,0.6)"
                          : "0 0 18px #22D3EE, 0 0 36px rgba(34,211,238,0.65)",
                    }}
                  />
                )}

                <div
                  className="absolute inset-0 rounded-full pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at center, rgba(34,211,238,0.12) 0%, transparent 68%)",
                  }}
                />

                <svg
                  viewBox="0 0 80 80"
                  className={`relative z-10 w-36 h-36 sm:w-48 sm:h-48 fill-none transition-transform duration-500 ${
                    scanning
                      ? "stroke-[#22D3EE] scale-105 drop-shadow-[0_0_26px_rgba(34,211,238,0.75)]"
                      : isFinished && deviceStatus === "passed"
                        ? "stroke-[#34D399] drop-shadow-[0_0_22px_rgba(52,211,153,0.55)]"
                        : isFinished && deviceStatus === "locked"
                          ? "stroke-[#F87171] opacity-80"
                          : "stroke-[#38BDF8] drop-shadow-[0_0_22px_rgba(56,189,248,0.5)]"
                  }`}
                  strokeWidth="1.9"
                >
                  <path d="M22 20 C22 10, 38 10, 40 18 C42 10, 58 10, 58 20 C62 34, 56 48, 52 66 C48 66, 44 48, 40 48 C36 48, 32 66, 28 66 C24 48, 18 34, 22 20 Z" />
                  <path d="M26 24 Q40 31 54 24" stroke="#F59E0B" strokeDasharray="3 2" />
                  <path d="M32 36 Q40 41 48 36" strokeOpacity="0.45" />
                </svg>

                <div className="absolute bottom-5 z-20 px-3.5 py-1 rounded-full bg-[#06101E]/85 border border-[#22D3EE]/40 text-[11px] font-extrabold text-[#BAE6FD] backdrop-blur">
                  {scanning
                    ? isAr ? `جاري فحص ${currentExam.dayLabelAr}...` : `Scanning ${currentExam.dayLabelEn}...`
                    : isFinished
                      ? isAr
                        ? `المتوسط النهائي: ${avgScore}% / ${PASS_THRESHOLD}%`
                        : `Final Average: ${avgScore}% / ${PASS_THRESHOLD}%`
                      : isAr
                        ? `جاهز: ${currentExam.dayLabelAr}`
                        : `Ready: ${currentExam.dayLabelEn}`}
                </div>
              </div>

              <div className="text-center space-y-1.5">
                <div className="text-xs font-extrabold text-[#38BDF8]" dir="ltr">
                  {isFinished
                    ? "All 3 Practical Exams Evaluated"
                    : `${currentExam.toothName} — ${isAr ? currentExam.toothAr : "Post-Carving Scan"}`}
                </div>
                {!isFinished && (
                  <div className="text-[11px] text-[#BAE6FD]/80">
                    {isAr ? currentExam.landmarksAr : currentExam.landmarksEn}
                  </div>
                )}
                {/* RMSE 3D Surface Deviation Badge */}
                <div className="flex items-center justify-center gap-2 flex-wrap pt-0.5">
                  <span
                    dir="ltr"
                    className={`px-3 py-1 rounded-full text-[11px] font-extrabold border tabular-nums ${
                      activeRmse === null
                        ? "bg-[#0B192E]/80 border-[#1E3A5F] text-[#94A3B8]"
                        : rmseOk
                          ? "bg-[#064E3B]/75 border-[#10B981] text-[#34D399]"
                          : "bg-[#450A0A]/80 border-[#EF4444] text-[#FCA5A5]"
                    }`}
                  >
                    {activeRmse !== null
                      ? `RMSE: ${activeRmse.toFixed(2)} mm (${rmseOk ? "≤" : ">"} ±${RMSE_TOLERANCE_MM.toFixed(2)} mm)`
                      : `RMSE Tolerance: ±${RMSE_TOLERANCE_MM.toFixed(2)} mm`}
                  </span>
                  <span className="text-[11px] text-[#94A3B8] inline-flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#22D3EE]" />
                    <span>{isAr ? "تقييم AI استرشادي" : "Advisory AI Score"}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* End Side Criteria Cards */}
            <div className="lg:col-span-3 space-y-4 order-3">
              {criteriaList.slice(2, 4).map((card) => (
                <div
                  key={card.key}
                  className="p-5 rounded-2xl bg-[#0B192E]/75 backdrop-blur-md border border-[#1E3A5F] shadow-xl space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold text-white" dir="ltr">
                        {card.label}
                      </div>
                      <div className="text-[11px] text-[#94A3B8]">{card.sub}</div>
                    </div>
                    <span
                      className="text-2xl font-extrabold tabular-nums shrink-0"
                      style={{ color: barColor(card.val, card.fallback) }}
                    >
                      {card.val !== null ? <CountUpNumber value={card.val} suffix="%" /> : "—"}
                    </span>
                  </div>
                  <AnimatedBar
                    percent={card.val ?? 0}
                    color={barColor(card.val, card.fallback)}
                    trackClassName="bg-[#132844]"
                    heightClassName="h-2"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Animated Vertical Bar Chart Panel for Evaluation Percentages */}
          <div className="relative z-10 rounded-2xl bg-[#0B192E]/85 backdrop-blur-md border border-[#1E3A5F] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-extrabold text-white">
                  {isAr
                    ? "الرسم البياني لنسب التقييم لكل معيار (Bar Chart)"
                    : "Evaluation Criteria Breakdown (Bar Chart)"}
                </h2>
                <p className="text-[11px] text-[#94A3B8]">
                  {isAr
                    ? `خط النجاح المرجعي عند ${PASS_THRESHOLD}% لكل معيار — تظهر النسب فور انتهاء الفحص.`
                    : `Passing reference line at ${PASS_THRESHOLD}% — bars animate after each scan.`}
                </p>
              </div>
              {activeResult && (
                <span className="px-3 py-1 rounded-full bg-[#133563] border border-[#22D3EE]/40 text-xs font-extrabold text-[#22D3EE] tabular-nums">
                  {isAr ? `النتيجة: ${activeResult.score}%` : `Overall: ${activeResult.score}%`}
                </span>
              )}
            </div>

            <div className="relative pt-5 pb-1">
              {/* 75% Reference Line */}
              <div
                className="pointer-events-none absolute inset-x-0 border-t border-dashed border-[#38BDF8]/55 z-10"
                style={{ bottom: `calc(28px + 144px * ${PASS_THRESHOLD / 100})` }}
              >
                <span className="absolute -top-4 end-1 px-1.5 py-0.5 rounded bg-[#0A192F] text-[10px] font-extrabold text-[#38BDF8] tabular-nums">
                  {PASS_THRESHOLD}%
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 items-end">
                {criteriaList.map((c, idx) => {
                  const pct = c.val ?? 0;
                  const fill = barColor(c.val, c.fallback);
                  return (
                    <div key={c.key} className="flex flex-col items-center gap-2">
                      <span
                        className="text-xs font-extrabold tabular-nums"
                        style={{ color: c.val !== null ? fill : "#64748B" }}
                      >
                        {c.val !== null ? <CountUpNumber value={pct} suffix="%" /> : "—"}
                      </span>
                      <div className="w-full max-w-[92px] h-[144px] rounded-t-xl bg-[#07111F] border border-[#1E3A5F] flex items-end overflow-hidden p-1">
                        <motion.div
                          initial={reduce ? false : { scaleY: 0 }}
                          animate={{ scaleY: pct / 100 }}
                          transition={
                            reduce
                              ? { duration: 0 }
                              : { duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }
                          }
                          style={{ backgroundColor: fill, transformOrigin: "bottom" }}
                          className="w-full h-full rounded-t-lg"
                        />
                      </div>
                      <div className="text-center leading-tight">
                        <div className="text-[11px] font-extrabold text-[#E2E8F0]" dir="ltr">
                          {c.label}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Floating Docking Bar */}
          <div className="relative z-10 rounded-2xl bg-[#0B192E]/90 backdrop-blur-md border border-[#38BDF8]/35 p-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            {/* 3 Exam Days Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {PRACTICAL_EXAMS.map((exam) => {
                const done = deviceAttempts.find((a) => a.attempt === exam.attempt);
                const isCurrent = !isFinished && currentExamNum === exam.attempt;

                return (
                  <div
                    key={exam.attempt}
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 border tabular-nums ${
                      done?.passed
                        ? "bg-[#064E3B]/80 border-[#10B981] text-[#34D399]"
                        : done && !done.passed
                          ? "bg-[#450A0A]/80 border-[#EF4444] text-[#FCA5A5]"
                          : isCurrent
                            ? "bg-[#22D3EE] border-[#22D3EE] text-[#061325]"
                            : "bg-[#112240] border-[#1E3A5F] text-[#94A3B8]"
                    }`}
                  >
                    {done?.passed ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : done && !done.passed ? (
                      <XCircle className="w-3.5 h-3.5" />
                    ) : (
                      <CalendarDays className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {isAr ? `يوم ${exam.attempt}` : `Day ${exam.attempt}`}
                      {done ? `: ${done.score}%` : `: ${isAr ? "قيد الانتظار" : "Pending"}`}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Demo Outcome Selector + Main Action */}
            <div className="flex flex-wrap items-center gap-2.5">
              {!isFinished && (
                <div className="inline-flex items-center rounded-xl bg-[#07111F] border border-[#1E3A5F] p-1 text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => setSimOutcome("fail")}
                    className={`px-2.5 py-1.5 rounded-lg cursor-pointer transition ${
                      simOutcome === "fail" ? "bg-[#7F1D1D] text-white" : "text-[#94A3B8] hover:text-white"
                    }`}
                  >
                    {isAr ? "نتيجة أقل من 75%" : "Score < 75%"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSimOutcome("pass")}
                    className={`px-2.5 py-1.5 rounded-lg cursor-pointer transition ${
                      simOutcome === "pass" ? "bg-[#065F46] text-white" : "text-[#94A3B8] hover:text-white"
                    }`}
                  >
                    {isAr ? "نتيجة أعلى من 75%" : "Score ≥ 75%"}
                  </button>
                </div>
              )}

              {!isFinished ? (
                <button
                  type="button"
                  onClick={handleScanTooth}
                  disabled={scanning}
                  className="w-full sm:w-auto justify-center px-6 py-3 rounded-xl bg-gradient-to-r from-[#22D3EE] to-[#0EA5E9] hover:from-[#38BDF8] hover:to-[#0284C7] disabled:opacity-60 text-[#061325] text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer shadow-[0_10px_28px_rgba(14,165,233,0.35)] transition"
                >
                  <ScanLine className="w-4 h-4" />
                  <span>
                    {scanning
                      ? isAr ? "جاري الفحص..." : "Scanning..."
                      : isAr
                        ? `فحص وتسجيل ${currentExam.dayLabelAr}`
                        : `Scan & Record ${currentExam.dayLabelEn}`}
                  </span>
                </button>
              ) : authRole === "student" ? (
                <Link
                  href="/student/result"
                  className={`px-6 py-3 rounded-xl text-white text-sm font-extrabold inline-flex items-center gap-2 transition shadow-lg ${
                    deviceStatus === "passed"
                      ? "bg-[#059669] hover:bg-[#047857]"
                      : "bg-[#DC2626] hover:bg-[#B91C1C]"
                  }`}
                >
                  {deviceStatus === "passed"
                    ? isAr ? "عرض النتيجة النهائية (الخطوة 5) ←" : "View Final Result (Step 5) →"
                    : isAr ? "عرض النتيجة النهائية — العملي مغلق ←" : "View Final Result — Locked →"}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-3 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer transition"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{isAr ? "بدء تجربة جديدة" : "Start New Demo"}</span>
                </button>
              )}
            </div>
          </div>
        </div>
        )}
      </StepGuard>
    </AppShell>
  );
}
