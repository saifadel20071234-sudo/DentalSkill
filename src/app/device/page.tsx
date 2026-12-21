"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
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

const PRACTICAL_EXAMS: {
  attempt: 1 | 2 | 3;
  dayLabelAr: string;
  dayLabelEn: string;
  toothName: string;
  toothAr: string;
}[] = [
  {
    attempt: 1,
    dayLabelAr: "اليوم 1 — الامتحان 1",
    dayLabelEn: "Day 1 — Exam 1",
    toothName: "Maxillary Central Incisor",
    toothAr: "القاطع العلوي الأوسط",
  },
  {
    attempt: 2,
    dayLabelAr: "اليوم 2 — الامتحان 2",
    dayLabelEn: "Day 2 — Exam 2",
    toothName: "Maxillary First Premolar",
    toothAr: "الضاحك العلوي الأول",
  },
  {
    attempt: 3,
    dayLabelAr: "اليوم 3 — الامتحان 3",
    dayLabelEn: "Day 3 — Exam 3",
    toothName: "Maxillary First Molar",
    toothAr: "الضرس العلوي الأول",
  },
];

function buildSimulatedExam(
  examMeta: (typeof PRACTICAL_EXAMS)[number],
  outcome: "pass" | "fail"
): DeviceAttemptRecord {
  if (outcome === "pass") {
    const score = examMeta.attempt === 1 ? 82 : examMeta.attempt === 2 ? 78 : 85;
    return {
      attempt: examMeta.attempt,
      dayLabelAr: examMeta.dayLabelAr,
      dayLabelEn: examMeta.dayLabelEn,
      toothName: examMeta.toothName,
      threshold: PASS_THRESHOLD,
      score,
      passed: true,
      shape: Math.min(96, score + 4),
      cusp: Math.max(70, score - 2),
      surface: Math.min(95, score + 3),
      occlusion: score,
      tipAr: `تم تسجيل نتيجة ${examMeta.dayLabelAr} (${score}%) بنجاح فوق حد النجاح (${PASS_THRESHOLD}%).`,
      tipEn: `Recorded ${examMeta.dayLabelEn} (${score}%) above the ${PASS_THRESHOLD}% target.`,
    };
  }

  const score = examMeta.attempt === 1 ? 66 : examMeta.attempt === 2 ? 64 : 62;
  const tips = {
    1: {
      ar: "حافة القاطع (Incisal Edge) تحتاج توازناً أدق مقارنة بالنموذج المرجعي.",
      en: "Incisal edge alignment needs finer symmetry against the 3D reference.",
    },
    2: {
      ar: "الفارق بين الحدبة الشدقية واللسانية أقل من المطلوب في الضاحك الأول.",
      en: "Height difference between buccal and lingual cusps is below reference.",
    },
    3: {
      ar: "الحدبة الـ Mesiolingual وعمق الأخدود المركزي يحتاجان دقة أعلى في الضرس الأول.",
      en: "Mesiolingual cusp and Central Groove depth require sharper definition.",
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
    shape: score + 5,
    cusp: score - 5,
    surface: score + 3,
    occlusion: score - 2,
    tipAr: tips.ar,
    tipEn: tips.en,
  };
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

  const [scanning, setScanning] = useState(false);
  const [simOutcome, setSimOutcome] = useState<"pass" | "fail">("pass");
  const [lastShown, setLastShown] = useState<DeviceAttemptRecord | null>(null);
  const [showCardModal, setShowCardModal] = useState(false);
  const [confirmedStart, setConfirmedStart] = useState(false);

  useEffect(() => {
    if (deviceAttempts.length > 0) {
      setConfirmedStart(true);
      if (!lastShown) {
        setLastShown(deviceAttempts[deviceAttempts.length - 1]);
      }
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

  const kpiCards = {
    shape: activeResult?.shape ?? null,
    cusp: activeResult?.cusp ?? null,
    surface: activeResult?.surface ?? null,
    occlusion: activeResult?.occlusion ?? null,
  };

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
                  Dental Skill AI • Practical Device Exam
                </div>
                <AnimatedHeading
                  text={isAr ? "تأكيد بدء الامتحان العملي" : "Ready to Start the Practical Exam?"}
                  className="text-2xl sm:text-3xl font-extrabold text-white"
                />
                <p className="text-xs sm:text-sm text-[#BAE6FD]/85 max-w-lg mx-auto leading-relaxed">
                  {isAr
                    ? "ستبدأ الآن تقييم الـ 3 امتحانات العملية على جهاز الفحص ثلاثي الأبعاد بعد النحت (يوم 1، يوم 2، يوم 3). يتم القرار النهائي بناءً على متوسط النتائج الثلاث (الحد الأدنى 75%)."
                    : "You are about to begin the 3-day post-carving practical evaluation on the 3D scanner. Final pass/lock status is determined by your 3-exam average (min 75%)."}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                {PRACTICAL_EXAMS.map((ex) => (
                  <div
                    key={ex.attempt}
                    className="rounded-xl bg-[#0B192E]/85 border border-[#1E3A5F] p-3.5 space-y-1"
                  >
                    <div className="font-extrabold text-[#38BDF8]">
                      {isAr ? ex.dayLabelAr : ex.dayLabelEn}
                    </div>
                    <div className="text-[11px] text-[#CBD5E1]" dir="ltr">
                      {ex.toothName}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setConfirmedStart(true)}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#22D3EE] to-[#0EA5E9] hover:from-[#38BDF8] hover:to-[#0284C7] text-[#061325] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-[0_10px_28px_rgba(14,165,233,0.35)] cursor-pointer transition"
                >
                  <ScanLine className="w-4 h-4" />
                  <span>{isAr ? "تأكيد وبدء امتحان الجهاز" : "Confirm & Start Practical Exam"}</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
        <div
          className="relative overflow-hidden rounded-2xl border border-[#1E3A5F] text-white shadow-2xl min-h-[calc(100vh-145px)] flex flex-col justify-between p-4 sm:p-8"
          style={{
            background:
              "radial-gradient(ellipse at 50% 42%, rgba(14,165,233,0.28), rgba(7,17,31,0) 58%), linear-gradient(180deg, #06101E 0%, #091B33 52%, #040B15 100%)",
          }}
        >
          {/* Top Studio Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 relative z-10">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-wide text-[#38BDF8]" dir="ltr">
                <span className="w-2 h-2 rounded-full bg-[#22D3EE] shadow-[0_0_10px_#22D3EE]" />
                <span>DENTALSKILL AI • 3-DAY PRACTICAL EXAMS STUDIO</span>
              </div>
              <AnimatedHeading
                text={isAr ? "تقييم الـ 3 امتحانات العملية (على 3 أيام)" : "3 Practical Exams Studio (Across 3 Days)"}
                className="text-2xl sm:text-3xl font-extrabold text-white"
              />
              <p className="text-xs text-[#94A3B8]">
                {isAr
                  ? `كل يوم امتحان مختلف بعد النحت — يُتخذ قرار النجاح أو الإغلاق بعد إتمام الـ 3 امتحانات بناءً على المتوسط العام (الحد الأدنى ${PASS_THRESHOLD}%).`
                  : `Each day evaluates a different carved tooth — final pass/lock decision is based on the 3-exam average (min ${PASS_THRESHOLD}%).`}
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

          {/* Inline Student Card Strip (toggleable) */}
          {showCardModal && (
            <div className="relative z-10 mt-4 p-4 rounded-xl bg-[#0B192E]/90 border border-[#22D3EE]/40 backdrop-blur grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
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
              className={`relative z-10 mt-5 px-4 py-3 rounded-xl border backdrop-blur flex flex-wrap items-center justify-between gap-3 ${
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
                      ? `القرار النهائي: ناجح عملي! المتوسط العام للـ 3 امتحانات ${avgScore}% (الحد الأدنى ${PASS_THRESHOLD}%)`
                      : `Final Decision: Passed Practical! 3-Exam Average is ${avgScore}% (Min ${PASS_THRESHOLD}%)`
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

          {/* Center Holographic Stage + Floating Glass KPI Cards */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center my-5 lg:my-8 flex-1">
            {/* Start Side KPI Cards */}
            <div className="lg:col-span-3 space-y-4 order-2 lg:order-1">
              {[
                { label: "Shape", sub: isAr ? "الشكل العام" : "Proportions", val: kpiCards.shape, color: "#38BDF8" },
                { label: "Cusp", sub: isAr ? "دقة الحدبات" : "Cusp Definition", val: kpiCards.cusp, color: "#FBBF24" },
              ].map((card) => (
                <div
                  key={card.label}
                  className="p-5 rounded-2xl bg-[#0B192E]/75 backdrop-blur-md border border-[#1E3A5F] shadow-xl space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-extrabold text-white" dir="ltr">
                        {card.label}
                      </div>
                      <div className="text-[11px] text-[#94A3B8]">{card.sub}</div>
                    </div>
                    <span className="text-2xl font-extrabold tabular-nums" style={{ color: card.color }}>
                      {card.val !== null ? <CountUpNumber value={card.val} suffix="%" /> : "—"}
                    </span>
                  </div>
                  <AnimatedBar percent={card.val ?? 0} color={card.color} trackClassName="bg-[#132844]" heightClassName="h-2" />
                </div>
              ))}
            </div>

            {/* Central Holographic Ring + Laser Scanner Beam */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center order-1 lg:order-2 space-y-4">
              <div
                className={`relative w-60 h-60 sm:w-80 sm:h-80 rounded-full flex items-center justify-center overflow-hidden transition-all duration-500 ${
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
                  className={`relative z-10 w-36 h-36 sm:w-52 sm:h-52 fill-none transition-transform duration-500 ${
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

              <div className="text-center space-y-1">
                <div className="text-xs font-extrabold text-[#38BDF8]" dir="ltr">
                  {isFinished
                    ? "All 3 Practical Exams Evaluated"
                    : `${currentExam.toothName} — Post-Carving Scan`}
                </div>
                <div className="text-[11px] text-[#94A3B8] inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#22D3EE]" />
                  <span>
                    {isFinished
                      ? isAr ? "القرار النهائي بناءً على متوسط الـ 3 نتائج" : "Final decision based on 3-exam average"
                      : isAr ? `${currentExam.toothAr} • تقييم AI استرشادي` : "Advisory AI Score — Doctor Oversight"}
                  </span>
                </div>
              </div>
            </div>

            {/* End Side KPI Cards */}
            <div className="lg:col-span-3 space-y-4 order-3">
              {[
                { label: "Surface", sub: isAr ? "نعومة السطح" : "Surface Quality", val: kpiCards.surface, color: "#34D399" },
                { label: "Occlusion", sub: isAr ? "تطابق الإطباق" : "Alignment", val: kpiCards.occlusion, color: "#22D3EE" },
              ].map((card) => (
                <div
                  key={card.label}
                  className="p-5 rounded-2xl bg-[#0B192E]/75 backdrop-blur-md border border-[#1E3A5F] shadow-xl space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-extrabold text-white" dir="ltr">
                        {card.label}
                      </div>
                      <div className="text-[11px] text-[#94A3B8]">{card.sub}</div>
                    </div>
                    <span className="text-2xl font-extrabold tabular-nums" style={{ color: card.color }}>
                      {card.val !== null ? <CountUpNumber value={card.val} suffix="%" /> : "—"}
                    </span>
                  </div>
                  <AnimatedBar percent={card.val ?? 0} color={card.color} trackClassName="bg-[#132844]" heightClassName="h-2" />
                </div>
              ))}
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
