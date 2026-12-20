"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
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
import { DeviceAttemptRecord, useApp } from "@/context/AppContext";
import { DEMO_STUDENT } from "@/data/mockData";

const ATTEMPT_THRESHOLDS: { attempt: 1 | 2 | 3; threshold: number }[] = [
  { attempt: 1, threshold: 80 },
  { attempt: 2, threshold: 75 },
  { attempt: 3, threshold: 70 },
];

function buildSimulatedAttempt(
  attempt: 1 | 2 | 3,
  threshold: number,
  outcome: "pass" | "fail"
): DeviceAttemptRecord {
  if (outcome === "pass") {
    const score = attempt === 1 ? 88 : attempt === 2 ? 82 : 76;
    return {
      attempt,
      threshold,
      score,
      passed: true,
      shape: Math.min(96, score + 4),
      cusp: Math.max(70, score - 2),
      surface: Math.min(95, score + 3),
      occlusion: score,
      tipAr: `اجتزت المطلوب (${threshold}%) بتقييم ${score}%. سيتم إرسال النتيجة لاعتماد الدكتور.`,
      tipEn: `You passed the required ${threshold}% threshold with ${score}%. Sent for doctor sign-off.`,
    };
  }

  const score = attempt === 1 ? 68 : attempt === 2 ? 66 : 61;
  const tips = {
    1: {
      ar: "الحدبة الـ Mesiolingual غير محددة بوضوح وعمق الأخدود المركزي أقل من النموذج المرجعي.",
      en: "Mesiolingual cusp lacks clear definition and the Central Groove is shallower than reference.",
    },
    2: {
      ar: "تحسن الشكل العام لكن انحناء السطح الإطباقي (Occlusion) ما زال يحتاج تعديل بسيط قبل المحاولة الأخيرة.",
      en: "Overall shape improved, but occlusal alignment still needs fine adjustment before your final attempt.",
    },
    3: {
      ar: "استُنفدت جميع المحاولات الثلاث دون بلوغ النسبة المطلوبة — تم إغلاق التقييم العملي مؤقتاً.",
      en: "All 3 attempts were used without reaching the passing score — practical evaluation is now locked.",
    },
  }[attempt];

  return {
    attempt,
    threshold,
    score,
    passed: false,
    shape: score + 5,
    cusp: score - 6,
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
  const [simOutcome, setSimOutcome] = useState<"pass" | "fail">("fail");
  const [lastShown, setLastShown] = useState<DeviceAttemptRecord | null>(null);
  const [showCardModal, setShowCardModal] = useState(false);

  useEffect(() => {
    if (deviceAttempts.length > 0 && !lastShown) {
      setLastShown(deviceAttempts[deviceAttempts.length - 1]);
    }
  }, [deviceAttempts, lastShown]);

  const currentAttemptNum = Math.min(3, deviceAttempts.length + 1) as 1 | 2 | 3;
  const currentRule = ATTEMPT_THRESHOLDS[currentAttemptNum - 1];
  const isFinished = deviceStatus === "passed" || deviceStatus === "locked";
  const activeResult = lastShown ?? deviceAttempts[deviceAttempts.length - 1] ?? null;

  const handleScanTooth = () => {
    if (scanning || isFinished) return;
    setScanning(true);
    window.setTimeout(() => {
      const record = buildSimulatedAttempt(currentAttemptNum, currentRule.threshold, simOutcome);
      recordDeviceAttempt(record);
      setLastShown(record);
      setScanning(false);
    }, 1350);
  };

  const handleReset = () => {
    resetDeviceAttempts();
    setLastShown(null);
    setSimOutcome("fail");
  };

  const kpiCards = {
    shape: activeResult?.shape ?? null,
    cusp: activeResult?.cusp ?? null,
    surface: activeResult?.surface ?? null,
    occlusion: activeResult?.occlusion ?? null,
  };

  return (
    <AppShell>
      <StepGuard allowedRoles={["student", "doctor", "admin"]} requireStep="studentVisited">
        <div
          className="relative overflow-hidden rounded-2xl border border-[#1E3A5F] text-white shadow-2xl min-h-[calc(100vh-145px)] flex flex-col justify-between p-5 sm:p-8"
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
                <span>DENTALSKILL AI • HOLOGRAPHIC SCAN STUDIO</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                {isAr ? "مسرح التقييم الهولوجرافي للسن" : "Holographic Tooth Evaluation Studio"}
              </h1>
              <p className="text-xs text-[#94A3B8]">
                {isAr
                  ? "ضع السن المنحوت داخل الحلقة لإجراء الفحص بعد النحت — 3 محاولات بنسب متدرجة (80% ← 75% ← 70%)."
                  : "Place your carved tooth inside the ring for post-carving scanning — 3 graded attempts (80% → 75% → 70%)."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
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
                <div className="text-[#94A3B8]">{isAr ? "المحاولات المتبقية" : "Remaining Attempts"}</div>
                <div className="font-extrabold text-[#34D399] tabular-nums mt-0.5">
                  {deviceStatus === "passed" ? 0 : 3 - deviceAttempts.length} / 3
                </div>
              </div>
            </div>
          )}

          {/* Status Banner (Pass / Fail / Lockout) */}
          {activeResult && (
            <div
              className={`relative z-10 mt-5 px-4 py-3 rounded-xl border backdrop-blur flex flex-wrap items-center justify-between gap-3 ${
                deviceStatus === "passed"
                  ? "bg-[#064E3B]/75 border-[#10B981] text-[#D1FAE5]"
                  : deviceStatus === "locked"
                    ? "bg-[#450A0A]/85 border-[#EF4444] text-[#FECACA]"
                    : "bg-[#451A03]/80 border-[#F59E0B] text-[#FEF3C7]"
              }`}
            >
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-extrabold">
                {deviceStatus === "passed" ? (
                  <CheckCircle2 className="w-5 h-5 text-[#34D399] shrink-0" />
                ) : deviceStatus === "locked" ? (
                  <Lock className="w-5 h-5 text-[#F87171] shrink-0" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-[#FBBF24] shrink-0" />
                )}
                <span>
                  {deviceStatus === "passed"
                    ? isAr
                      ? `مبروك! اجتزت العملي من المحاولة ${activeResult.attempt} بنسبة ${activeResult.score}% (الهدف ${activeResult.threshold}%)`
                      : `Passed practical on Attempt ${activeResult.attempt} with ${activeResult.score}% (Target ${activeResult.threshold}%)`
                    : deviceStatus === "locked"
                      ? isAr
                        ? "تم إغلاق العملي — استُنفدت المحاولات الثلاث (3 / 3). تواصل مع الدكتور أو الأدمن لمحاولة استثنائية."
                        : "Practical Locked — All 3 attempts exhausted (3 / 3). Request an exceptional attempt from Doctor/Admin."
                      : isAr
                        ? `المحاولة ${activeResult.attempt}: حققت ${activeResult.score}% (المطلوب ${activeResult.threshold}%) — عدّل السن وأعد الفحص`
                        : `Attempt ${activeResult.attempt}: scored ${activeResult.score}% (target ${activeResult.threshold}%) — refine and re-scan`}
                </span>
              </div>
              <span className="text-[11px] font-bold opacity-90">
                {isAr ? activeResult.tipAr : activeResult.tipEn}
              </span>
            </div>
          )}

          {/* Center Holographic Stage + Floating Glass KPI Cards */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-8 flex-1">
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
                      {card.val !== null ? `${card.val}%` : "—"}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#132844] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${card.val ?? 0}%`, backgroundColor: card.color }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Central Holographic Ring + Laser Scanner Beam */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center order-1 lg:order-2 space-y-4">
              <div
                className={`relative w-72 h-72 sm:w-80 sm:h-80 rounded-full flex items-center justify-center overflow-hidden transition-all duration-500 ${
                  deviceStatus === "passed"
                    ? "border-2 border-dashed border-[#10B981]/70 shadow-[0_0_80px_rgba(16,185,129,0.28),inset_0_0_50px_rgba(16,185,129,0.16)]"
                    : deviceStatus === "locked"
                      ? "border-2 border-dashed border-[#EF4444]/70 shadow-[0_0_80px_rgba(239,68,68,0.25),inset_0_0_50px_rgba(239,68,68,0.14)]"
                      : "border-2 border-dashed border-[#22D3EE]/60 shadow-[0_0_80px_rgba(14,165,233,0.28),inset_0_0_55px_rgba(34,211,238,0.16)]"
                }`}
              >
                {/* Inner subtle grid circle */}
                <div
                  className="absolute inset-4 rounded-full opacity-25 pointer-events-none"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(34,211,238,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.35) 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                />

                {/* Sweeping Laser Scan Beam (from Concept #1) */}
                {deviceStatus !== "locked" && (
                  <div
                    className={`absolute left-0 right-0 h-[3px] pointer-events-none z-20 ${
                      scanning ? "scan-beam-fast" : "scan-beam"
                    }`}
                    style={{
                      background:
                        deviceStatus === "passed"
                          ? "linear-gradient(90deg, transparent, #34D399, transparent)"
                          : "linear-gradient(90deg, transparent, #22D3EE, transparent)",
                      boxShadow:
                        deviceStatus === "passed"
                          ? "0 0 18px #34D399, 0 0 36px rgba(52,211,153,0.6)"
                          : "0 0 18px #22D3EE, 0 0 36px rgba(34,211,238,0.65)",
                    }}
                  />
                )}

                {/* Faint scan glow behind beam */}
                <div
                  className="absolute inset-0 rounded-full pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at center, rgba(34,211,238,0.12) 0%, transparent 68%)",
                  }}
                />

                {/* 3D Tooth Wireframe SVG */}
                <svg
                  viewBox="0 0 80 80"
                  className={`relative z-10 w-44 h-44 sm:w-52 sm:h-52 fill-none transition-transform duration-500 ${
                    scanning
                      ? "stroke-[#22D3EE] scale-105 drop-shadow-[0_0_26px_rgba(34,211,238,0.75)]"
                      : deviceStatus === "passed"
                        ? "stroke-[#34D399] drop-shadow-[0_0_22px_rgba(52,211,153,0.55)]"
                        : deviceStatus === "locked"
                          ? "stroke-[#F87171] opacity-80"
                          : "stroke-[#38BDF8] drop-shadow-[0_0_22px_rgba(56,189,248,0.5)]"
                  }`}
                  strokeWidth="1.9"
                >
                  <path d="M22 20 C22 10, 38 10, 40 18 C42 10, 58 10, 58 20 C62 34, 56 48, 52 66 C48 66, 44 48, 40 48 C36 48, 32 66, 28 66 C24 48, 18 34, 22 20 Z" />
                  <path d="M26 24 Q40 31 54 24" stroke="#F59E0B" strokeDasharray="3 2" />
                  <path d="M32 36 Q40 41 48 36" strokeOpacity="0.45" />
                </svg>

                {/* Floating live status badge at bottom of ring */}
                <div className="absolute bottom-5 z-20 px-3.5 py-1 rounded-full bg-[#06101E]/85 border border-[#22D3EE]/40 text-[11px] font-extrabold text-[#BAE6FD] backdrop-blur">
                  {scanning
                    ? isAr ? "جاري المسح ثلاثي الأبعاد..." : "3D Scanning..."
                    : activeResult
                      ? isAr
                        ? `النتيجة: ${activeResult.score}% / الهدف ${activeResult.threshold}%`
                        : `Score: ${activeResult.score}% / Target ${activeResult.threshold}%`
                      : isAr
                        ? `جاهز لفحص المحاولة ${currentAttemptNum} (${currentRule.threshold}%)`
                        : `Ready — Attempt ${currentAttemptNum} (${currentRule.threshold}%)`}
                </div>
              </div>

              <div className="text-center space-y-1">
                <div className="text-xs font-extrabold text-[#38BDF8]" dir="ltr">
                  Maxillary First Molar — Post-Carving 3D Scan
                </div>
                <div className="text-[11px] text-[#94A3B8] inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#22D3EE]" />
                  <span>{isAr ? "تقييم AI استرشادي — يخضع لاعتماد الدكتور" : "Advisory AI Score — Doctor Oversight"}</span>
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
                      {card.val !== null ? `${card.val}%` : "—"}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#132844] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${card.val ?? 0}%`, backgroundColor: card.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Floating Docking Bar */}
          <div className="relative z-10 rounded-2xl bg-[#0B192E]/90 backdrop-blur-md border border-[#38BDF8]/35 p-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            {/* 3 Attempt Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {ATTEMPT_THRESHOLDS.map((rule) => {
                const done = deviceAttempts.find((a) => a.attempt === rule.attempt);
                const isCurrent = !isFinished && currentAttemptNum === rule.attempt;

                return (
                  <div
                    key={rule.attempt}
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
                    ) : null}
                    <span>
                      {isAr ? `م${rule.attempt}` : `A${rule.attempt}`}
                      {done
                        ? `: ${done.score}% / ${rule.threshold}%`
                        : `: ${isAr ? "الهدف" : "Target"} ${rule.threshold}%`}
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
                    {isAr ? "تجربة رسوب" : "Demo Fail"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSimOutcome("pass")}
                    className={`px-2.5 py-1.5 rounded-lg cursor-pointer transition ${
                      simOutcome === "pass" ? "bg-[#065F46] text-white" : "text-[#94A3B8] hover:text-white"
                    }`}
                  >
                    {isAr ? "تجربة نجاح" : "Demo Pass"}
                  </button>
                </div>
              )}

              {!isFinished ? (
                <button
                  type="button"
                  onClick={handleScanTooth}
                  disabled={scanning}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#22D3EE] to-[#0EA5E9] hover:from-[#38BDF8] hover:to-[#0284C7] disabled:opacity-60 text-[#061325] text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer shadow-[0_10px_28px_rgba(14,165,233,0.35)] transition"
                >
                  <ScanLine className="w-4 h-4" />
                  <span>
                    {scanning
                      ? isAr ? "جاري الفحص..." : "Scanning..."
                      : isAr
                        ? `بدء الفحص الهولوجرافي — المحاولة ${currentAttemptNum}`
                        : `Start Holographic Scan — Attempt ${currentAttemptNum}`}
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
                    : isAr ? "عرض النتيجة النهائية — راسب عملي ←" : "View Final Result — Locked →"}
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
      </StepGuard>
    </AppShell>
  );
}
