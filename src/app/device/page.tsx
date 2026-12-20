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

  const [stepView, setStepView] = useState<"card" | "place" | "result">("place");
  const [scanning, setScanning] = useState(false);
  const [simOutcome, setSimOutcome] = useState<"pass" | "fail">("fail");
  const [lastShown, setLastShown] = useState<DeviceAttemptRecord | null>(null);

  useEffect(() => {
    if (deviceAttempts.length > 0 && !lastShown) {
      setLastShown(deviceAttempts[deviceAttempts.length - 1]);
      if (deviceStatus === "passed" || deviceStatus === "locked") {
        setStepView("result");
      }
    }
  }, [deviceAttempts, deviceStatus, lastShown]);

  const currentAttemptNum = Math.min(3, deviceAttempts.length + 1) as 1 | 2 | 3;
  const currentRule = ATTEMPT_THRESHOLDS[currentAttemptNum - 1];
  const isFinished = deviceStatus === "passed" || deviceStatus === "locked";

  const handleScanTooth = () => {
    if (scanning || isFinished) return;
    setScanning(true);
    window.setTimeout(() => {
      const record = buildSimulatedAttempt(currentAttemptNum, currentRule.threshold, simOutcome);
      recordDeviceAttempt(record);
      setLastShown(record);
      setScanning(false);
      setStepView("result");
    }, 1200);
  };

  const handleNextAttempt = () => {
    setStepView("place");
  };

  const handleReset = () => {
    resetDeviceAttempts();
    setLastShown(null);
    setStepView("place");
    setSimOutcome("fail");
  };

  const activeResult = lastShown ?? deviceAttempts[deviceAttempts.length - 1] ?? null;

  return (
    <AppShell>
      <StepGuard allowedRoles={["student", "doctor", "admin"]} requireStep="studentVisited">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-xl font-extrabold text-[#0B2545]">
                {isAr
                  ? "جهاز فحص السن بعد النحت (3 محاولات بنسب متدرجة)"
                  : "Post-Carving Tooth Evaluation Unit (3 Graded Attempts)"}
              </h1>
              <p className="text-xs text-[#475569] mt-0.5">
                {isAr
                  ? "يوضع السن داخل الجهاز بعد الانتهاء من النحت — المحاولة 1 (80%) • المحاولة 2 (75%) • المحاولة 3 (70%)."
                  : "Place the carved tooth inside the unit after carving — Attempt 1 (80%) • Attempt 2 (75%) • Attempt 3 (70%)."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleReset}
                className="px-3 py-2 rounded-lg border border-[#BAE6FD] bg-white hover:bg-[#E0F2FE] text-xs font-bold text-[#0B2545] inline-flex items-center gap-1.5 cursor-pointer transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isAr ? "إعادة ضبط المحاكاة" : "Reset Simulation"}</span>
              </button>
              <Link
                href="/doctor"
                className="px-3.5 py-2 rounded-lg border border-[#BAE6FD] bg-white hover:bg-[#E0F2FE] text-xs font-bold text-[#0B2545] transition"
              >
                {isAr ? "عرض في لوحة الدكتور ↗" : "Doctor Portal ↗"}
              </Link>
            </div>
          </div>

          {/* Dark Navy-Slate Device Canvas */}
          <div className="rounded-xl bg-[#0A192F] border border-[#1E3A5F] text-white p-4 sm:p-6 shadow-lg space-y-5">
            {/* Device Top Strip + Card/Unit Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1E3A5F]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#133563] border border-[#22D3EE]/40 flex items-center justify-center text-[#22D3EE]">
                  <ScanLine className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-extrabold text-[#22D3EE]" dir="ltr">
                    Dental Skill AI — Post-Carving Scanner
                  </div>
                  <div className="text-[11px] text-[#94A3B8]">
                    {isAr
                      ? "فحص السن بعد النحت • 3 محاولات كحد أقصى"
                      : "Post-carving 3D scan • Maximum 3 attempts"}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setStepView("card")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition ${
                    stepView === "card"
                      ? "bg-[#22D3EE] text-[#07111F]"
                      : "bg-[#112240] text-[#BAE6FD]/80 border border-[#1E3A5F] hover:text-white"
                  }`}
                >
                  {isAr ? "بيانات البطاقة" : "Card Info"}
                </button>
                <button
                  type="button"
                  onClick={() => !isFinished && setStepView("place")}
                  disabled={isFinished}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    isFinished
                      ? "bg-[#112240]/50 text-[#64748B] border border-[#1E3A5F] cursor-not-allowed"
                      : stepView === "place"
                        ? "bg-[#22D3EE] text-[#07111F] cursor-pointer"
                        : "bg-[#112240] text-[#BAE6FD]/80 border border-[#1E3A5F] hover:text-white cursor-pointer"
                  }`}
                >
                  {isAr ? "وضع السن والفحص" : "Place & Scan"}
                </button>
                <button
                  type="button"
                  onClick={() => activeResult && setStepView("result")}
                  disabled={!activeResult}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    !activeResult
                      ? "bg-[#112240]/50 text-[#64748B] border border-[#1E3A5F] cursor-not-allowed"
                      : stepView === "result"
                        ? "bg-[#22D3EE] text-[#07111F] cursor-pointer"
                        : "bg-[#112240] text-[#BAE6FD]/80 border border-[#1E3A5F] hover:text-white cursor-pointer"
                  }`}
                >
                  {isAr ? "نتيجة الفحص" : "Scan Result"}
                </button>
              </div>
            </div>

            {/* 3-Attempt Graded Threshold Tracker */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {ATTEMPT_THRESHOLDS.map((rule) => {
                const done = deviceAttempts.find((a) => a.attempt === rule.attempt);
                const isCurrent = !isFinished && currentAttemptNum === rule.attempt;
                const isSkipped = deviceStatus === "passed" && !done;

                return (
                  <div
                    key={rule.attempt}
                    className={`rounded-lg p-3 border flex items-center justify-between transition ${
                      done?.passed
                        ? "bg-[#064E3B]/60 border-[#10B981]"
                        : done && !done.passed
                          ? "bg-[#450A0A]/60 border-[#EF4444]"
                          : isCurrent
                            ? "bg-[#133563] border-[#22D3EE]"
                            : "bg-[#112240]/60 border-[#1E3A5F] opacity-70"
                    }`}
                  >
                    <div>
                      <div className="text-xs font-extrabold">
                        {isAr ? `المحاولة ${rule.attempt}` : `Attempt ${rule.attempt}`}
                      </div>
                      <div className="text-[11px] text-[#BAE6FD] tabular-nums">
                        {isAr ? `نسبة النجاح: ${rule.threshold}%` : `Pass target: ${rule.threshold}%`}
                      </div>
                    </div>
                    <div className="text-end">
                      {done ? (
                        <div className={`text-xs font-extrabold tabular-nums inline-flex items-center gap-1 ${done.passed ? "text-[#34D399]" : "text-[#F87171]"}`}>
                          {done.passed ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                          {done.score}%
                        </div>
                      ) : isCurrent ? (
                        <span className="px-2 py-0.5 rounded bg-[#22D3EE] text-[#07111F] text-[10px] font-extrabold">
                          {isAr ? "الحالية" : "Active"}
                        </span>
                      ) : isSkipped ? (
                        <span className="text-[10px] font-semibold text-[#94A3B8]">
                          {isAr ? "غير مطلوبة" : "Not needed"}
                        </span>
                      ) : (
                        <span className="text-[10px] font-semibold text-[#94A3B8]">
                          {isAr ? "مغلقة" : "Waiting"}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* View: Card Info */}
            {stepView === "card" && (
              <div className="max-w-sm mx-auto py-6 text-center space-y-4">
                <div className="w-14 h-14 rounded-xl bg-[#133563] border border-[#22D3EE]/50 mx-auto flex items-center justify-center text-[#22D3EE]">
                  <CreditCard className="w-7 h-7" />
                </div>
                <h2 className="text-lg font-extrabold">
                  {isAr ? "بطاقة الطالب مُتحقّق منها" : "Student Card Verified"}
                </h2>
                <div className="space-y-2 text-start text-xs">
                  <div className="p-3 rounded-lg bg-[#112240] border border-[#1E3A5F] flex justify-between">
                    <span className="text-[#94A3B8]">{isAr ? "الطالب" : "Student"}</span>
                    <span className="font-bold text-white">{isAr ? DEMO_STUDENT.nameAr : DEMO_STUDENT.nameEn}</span>
                  </div>
                  <div className="p-3 rounded-lg bg-[#112240] border border-[#1E3A5F] flex justify-between">
                    <span className="text-[#94A3B8]">{isAr ? "الرقم الجامعي" : "Student ID"}</span>
                    <span className="font-mono font-bold text-white">{DEMO_STUDENT.id}</span>
                  </div>
                  <div className="p-3 rounded-lg bg-[#112240] border border-[#1E3A5F] flex justify-between">
                    <span className="text-[#94A3B8]">{isAr ? "المحاولات المتبقية" : "Remaining Attempts"}</span>
                    <span className="font-bold text-[#22D3EE] tabular-nums">
                      {deviceStatus === "passed" ? 0 : 3 - deviceAttempts.length} / 3
                    </span>
                  </div>
                </div>
                {!isFinished && (
                  <button
                    type="button"
                    onClick={() => setStepView("place")}
                    className="w-full py-2.5 rounded-lg bg-[#22D3EE] text-[#07111F] text-sm font-extrabold cursor-pointer hover:bg-[#38BDF8] transition"
                  >
                    {isAr ? "الانتقال لوضع السن" : "Go to Tooth Placement"}
                  </button>
                )}
              </div>
            )}

            {/* View: Place Carved Tooth & Scan */}
            {stepView === "place" && !isFinished && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center py-2">
                <div className="lg:col-span-5 bg-[#07111F] border border-[#22D3EE]/35 rounded-xl p-6 text-center space-y-3 relative overflow-hidden">
                  {scanning && (
                    <div className="absolute inset-x-0 top-0 h-1 bg-[#22D3EE] animate-pulse" />
                  )}
                  <div className="text-[11px] font-bold text-[#22D3EE]" dir="ltr">
                    {scanning ? "3D Scanning in Progress..." : "Carved Tooth Chamber — Ready"}
                  </div>
                  <svg
                    viewBox="0 0 80 80"
                    className={`w-28 h-28 mx-auto fill-none transition ${
                      scanning ? "stroke-[#22D3EE] scale-105" : "stroke-[#38BDF8]"
                    }`}
                    strokeWidth="2.2"
                  >
                    <path d="M22 20 C22 10, 38 10, 40 18 C42 10, 58 10, 58 20 C62 34, 56 48, 52 66 C48 66, 44 48, 40 48 C36 48, 32 66, 28 66 C24 48, 18 34, 22 20 Z" />
                    <path d="M26 24 Q40 31 54 24" stroke="#F59E0B" strokeDasharray="3 2" />
                    {scanning && (
                      <line x1="12" y1="40" x2="68" y2="40" stroke="#22D3EE" strokeWidth="2.5" />
                    )}
                  </svg>
                  <div className="text-xs text-[#94A3B8]">
                    {isAr
                      ? "ضع السن المنحوت (Maxillary First Molar) داخل الحجرة ثم اضغط بدء الفحص"
                      : "Place your carved Maxillary First Molar inside the chamber and start scanning"}
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <div className="space-y-1.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#133563] text-[#38BDF8] text-[11px] font-extrabold">
                      {isAr
                        ? `المحاولة ${currentAttemptNum} من 3 — المطلوب للنجاح: ${currentRule.threshold}%`
                        : `Attempt ${currentAttemptNum} of 3 — Passing Target: ${currentRule.threshold}%`}
                    </span>
                    <h2 className="text-lg font-extrabold text-white">
                      {isAr
                        ? "التقييم يتم بعد الانتهاء من النحت فقط"
                        : "Evaluation Runs After You Finish Carving"}
                    </h2>
                    <p className="text-xs text-[#CBD5E1] leading-relaxed">
                      {isAr
                        ? `بعد ما تخلّص نحت السن، حطّه داخل الجهاز عشان يفحصه بالذكاء الاصطناعي. لو حققت ${currentRule.threshold}% أو أكتر هتنجح وتنتهي من العملي فوراً. لو أقل، هيتاحلك التعديل وإعادة الفحص في المحاولة التالية.`
                        : `Once finished carving, insert the tooth for AI scanning. Scoring ${currentRule.threshold}% or higher completes the practical immediately. Otherwise you can refine and use the next attempt.`}
                    </p>
                  </div>

                  {/* Subtle Demo Mode Toggle for live presentation to doctor */}
                  <div className="p-3 rounded-lg bg-[#112240] border border-[#1E3A5F] space-y-2">
                    <div className="text-[11px] font-bold text-[#94A3B8]">
                      {isAr
                        ? "وضع العرض التجريبي (اختَر نتيجة الفحص لتجربة السيناريوهين أمام الدكتور):"
                        : "Demo Simulation Outcome (choose to test pass or lockout live):"}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setSimOutcome("fail")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer border transition ${
                          simOutcome === "fail"
                            ? "bg-[#7F1D1D] border-[#EF4444] text-white"
                            : "bg-[#0A192F] border-[#1E3A5F] text-[#CBD5E1]"
                        }`}
                      >
                        {isAr ? "محاكاة نتيجة أقل من المطلوب (رسوب)" : "Simulate Below Target (Fail)"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSimOutcome("pass")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer border transition ${
                          simOutcome === "pass"
                            ? "bg-[#065F46] border-[#10B981] text-white"
                            : "bg-[#0A192F] border-[#1E3A5F] text-[#CBD5E1]"
                        }`}
                      >
                        {isAr ? "محاكاة نتيجة أعلى من المطلوب (نجاح)" : "Simulate Above Target (Pass)"}
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleScanTooth}
                    disabled={scanning}
                    className="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#22D3EE] hover:bg-[#38BDF8] disabled:opacity-60 text-[#07111F] text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer transition"
                  >
                    <ScanLine className="w-4 h-4" />
                    <span>
                      {scanning
                        ? isAr ? "جاري فحص السن ثلاثي الأبعاد..." : "Scanning 3D Tooth..."
                        : isAr
                          ? `بدء فحص المحاولة ${currentAttemptNum}`
                          : `Start Scan — Attempt ${currentAttemptNum}`}
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* View: Attempt Result / Passed / Locked */}
            {stepView === "result" && activeResult && (
              <div className="space-y-5 py-2">
                {/* Status Banner */}
                {deviceStatus === "passed" ? (
                  <div className="p-4 rounded-xl bg-[#064E3B]/70 border-2 border-[#10B981] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-[#34D399] font-extrabold text-sm">
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      <span>
                        {isAr
                          ? `مبروك! نجحت في العملي من المحاولة ${activeResult.attempt} بنسبة ${activeResult.score}% (المطلوب ${activeResult.threshold}%)`
                          : `Passed practical on Attempt ${activeResult.attempt} with ${activeResult.score}% (Target: ${activeResult.threshold}%)`}
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-[#10B981] text-[#052E16] text-[11px] font-extrabold">
                      {isAr ? "اكتمل العملي ✓" : "Practical Complete ✓"}
                    </span>
                  </div>
                ) : deviceStatus === "locked" ? (
                  <div className="p-4 rounded-xl bg-[#450A0A]/80 border-2 border-[#EF4444] space-y-1.5">
                    <div className="flex items-center gap-2.5 text-[#FCA5A5] font-extrabold text-sm">
                      <Lock className="w-5 h-5 shrink-0" />
                      <span>
                        {isAr
                          ? "تم إغلاق العملي — استنفدت جميع المحاولات الثلاث (3 / 3)"
                          : "Practical Locked — All 3 Attempts Exhausted (3 / 3)"}
                      </span>
                    </div>
                    <p className="text-xs text-[#FECACA]">
                      {isAr
                        ? "لم يتم تحقيق النسبة المطلوبة في المحاولات الثلاث. يمكنك عرض النتيجة النهائية (راسب عملي) والتواصل مع الدكتور أو الأدمن لطلب فتح محاولة إضافية استثنائية."
                        : "Target score was not met across 3 attempts. View your final result (Failed Practical) and request an exceptional attempt from your Doctor or Admin."}
                    </p>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-[#451A03]/70 border-2 border-[#F59E0B] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-[#FBBF24] font-extrabold text-sm">
                      <AlertTriangle className="w-5 h-5 shrink-0" />
                      <span>
                        {isAr
                          ? `لم تتجاوز المحاولة ${activeResult.attempt}: حققت ${activeResult.score}% والمطلوب ${activeResult.threshold}%`
                          : `Attempt ${activeResult.attempt} not passed: scored ${activeResult.score}% (target ${activeResult.threshold}%)`}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-[#FDE68A]">
                      {isAr
                        ? `متبقي ${3 - deviceAttempts.length} محاولات`
                        : `${3 - deviceAttempts.length} attempts left`}
                    </span>
                  </div>
                )}

                {/* Score Ring + Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-4 text-center space-y-2.5">
                    <div
                      className={`w-32 h-32 rounded-full border-[6px] mx-auto flex flex-col items-center justify-center bg-[#07111F] ${
                        activeResult.passed ? "border-[#10B981]" : "border-[#EF4444]"
                      }`}
                    >
                      <span className="text-4xl font-extrabold tabular-nums">{activeResult.score}%</span>
                      <span className="text-[11px] font-bold text-[#94A3B8] tabular-nums">
                        {isAr ? `المطلوب ${activeResult.threshold}%` : `Target ${activeResult.threshold}%`}
                      </span>
                    </div>
                    <div className="text-[11px] font-semibold text-[#BAE6FD] inline-flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{isAr ? "تقييم AI استرشادي — يخضع لمراجعة الدكتور" : "Advisory AI Score — Doctor Oversight"}</span>
                    </div>
                  </div>

                  <div className="md:col-span-8 space-y-3">
                    {[
                      { label: "Shape & Proportions", value: activeResult.shape, color: "#38BDF8" },
                      { label: "Cusp Definition", value: activeResult.cusp, color: "#F59E0B" },
                      { label: "Surface Quality", value: activeResult.surface, color: "#34D399" },
                      { label: "Occlusion Alignment", value: activeResult.occlusion, color: "#22D3EE" },
                    ].map((m) => (
                      <div key={m.label} className="space-y-1">
                        <div className="flex justify-between text-xs font-bold">
                          <span>{m.label}</span>
                          <span className="tabular-nums" style={{ color: m.color }}>
                            {m.value}%
                          </span>
                        </div>
                        <div className="h-2 bg-[#112240] rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${m.value}%`, background: m.color }} />
                        </div>
                      </div>
                    ))}
                    <div className="p-3 rounded-lg bg-[#112240] border border-[#1E3A5F] text-xs text-[#E2E8F0]">
                      <strong className="text-[#38BDF8]">{isAr ? "ملاحظة الجهاز:" : "Scanner Feedback:"}</strong>{" "}
                      {isAr ? activeResult.tipAr : activeResult.tipEn}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap justify-end gap-2 pt-2 border-t border-[#1E3A5F]">
                  {!isFinished && (
                    <button
                      type="button"
                      onClick={handleNextAttempt}
                      className="px-5 py-2.5 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#07111F] text-xs font-extrabold cursor-pointer transition"
                    >
                      {isAr
                        ? `تعديل السن وبدء المحاولة ${currentAttemptNum} (المطلوب ${currentRule.threshold}%)`
                        : `Refine Tooth & Start Attempt ${currentAttemptNum} (${currentRule.threshold}%)`}
                    </button>
                  )}

                  {isFinished && authRole === "student" && (
                    <Link
                      href="/student/result"
                      className={`px-5 py-2.5 rounded-lg text-white text-xs font-extrabold transition ${
                        deviceStatus === "passed"
                          ? "bg-[#059669] hover:bg-[#047857]"
                          : "bg-[#DC2626] hover:bg-[#B91C1C]"
                      }`}
                    >
                      {deviceStatus === "passed"
                        ? isAr ? "عرض النتيجة النهائية (الخطوة 5) ←" : "View Final Result (Step 5) →"
                        : isAr ? "عرض النتيجة النهائية — راسب عملي (الخطوة 5) ←" : "View Final Result — Locked (Step 5) →"}
                    </Link>
                  )}
                </div>
              </div>
            )}

            {/* Attempts History Log */}
            {deviceAttempts.length > 0 && (
              <div className="pt-4 border-t border-[#1E3A5F] space-y-2">
                <div className="text-xs font-extrabold text-[#BAE6FD]">
                  {isAr ? "سجل المحاولات المسجّلة" : "Recorded Attempts Log"}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {deviceAttempts.map((a) => (
                    <div
                      key={a.attempt}
                      className="p-2.5 rounded-lg bg-[#112240] border border-[#1E3A5F] flex items-center justify-between text-xs"
                    >
                      <span className="font-bold">
                        {isAr ? `المحاولة ${a.attempt}` : `Attempt ${a.attempt}`}
                      </span>
                      <span className="tabular-nums text-[#CBD5E1]">
                        {a.score}% / {a.threshold}%
                      </span>
                      <span className={`font-extrabold ${a.passed ? "text-[#34D399]" : "text-[#F87171]"}`}>
                        {a.passed ? (isAr ? "ناجح" : "Pass") : isAr ? "راسب" : "Fail"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </StepGuard>
    </AppShell>
  );
}
