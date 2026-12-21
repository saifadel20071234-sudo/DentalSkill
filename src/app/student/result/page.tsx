"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Award, CheckCircle2, Lock, XCircle } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { StepGuard } from "@/components/StepGuard";
import { AnimatedHeading, CountUpNumber, MotionCard, StaggerGrid } from "@/components/MotionPrimitives";
import { useApp } from "@/context/AppContext";
import { DEMO_STUDENT } from "@/data/mockData";

export default function StudentResultPage() {
  const {
    locale,
    lastExamScore,
    deviceScore,
    deviceAttempts,
    deviceStatus,
  } = useApp();
  const isAr = locale === "ar";

  const mcq = lastExamScore ?? DEMO_STUDENT.mcqMastery;
  const practicalAvg = deviceScore ?? 0;
  const combined = Math.round(mcq * 0.4 + practicalAvg * 0.6);
  const isEligible = DEMO_STUDENT.cumulativeRate >= 2.5;
  const isLocked = deviceStatus === "locked";
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <AppShell>
      <StepGuard allowedRoles={["student"]} requireStep="deviceDone">
        <div className="max-w-4xl mx-auto space-y-5">
          {/* Header Banner */}
          <div
            className={`rounded-xl text-white p-6 sm:p-8 border flex flex-col sm:flex-row sm:items-center justify-between gap-5 ${
              isLocked ? "bg-[#450A0A] border-[#7F1D1D]" : "bg-[#0B2545] border-[#1E3A5F]"
            }`}
          >
            <div className="space-y-2">
              <div
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                  isLocked ? "bg-[#7F1D1D] text-[#FECACA]" : "bg-[#133563] text-[#38BDF8]"
                }`}
              >
                {isLocked ? <Lock className="w-4 h-4" /> : <Award className="w-4 h-4" />}
                <span>
                  {isLocked
                    ? isAr
                      ? "الخطوة 5 من 5 — العملي مغلق (المتوسط أقل من 75%)"
                      : "Step 5 of 5 — Practical Locked (Avg < 75%)"
                    : isAr
                      ? "الخطوة 5 من 5 — النتيجة النهائية للطالب"
                      : "Step 5 of 5 — Final Student Result"}
                </span>
              </div>
              <AnimatedHeading
                text={isAr ? DEMO_STUDENT.nameAr : DEMO_STUDENT.nameEn}
                className="text-2xl font-extrabold"
              />
              <p className="text-xs text-white/80">
                {isLocked
                  ? isAr
                    ? `الرقم الجامعي #${DEMO_STUDENT.id} • درجة الامتحان العملي (${practicalAvg}%) أقل من الحد الأدنى المطلوب (75%) — تم إغلاق العملي.`
                    : `Student ID #${DEMO_STUDENT.id} • Your practical score (${practicalAvg}%) is below the 75% threshold — practical is locked.`
                  : isAr
                    ? `الرقم الجامعي #${DEMO_STUDENT.id} • تم إتمام الامتحان النظري والامتحان العملي بنجاح (${practicalAvg}%).`
                    : `Student ID #${DEMO_STUDENT.id} • Completed theoretical and practical exams (${practicalAvg}%).`}
              </p>
            </div>
            <div
              className={`w-28 h-28 rounded-full border-[6px] bg-[#07111F] flex flex-col items-center justify-center shrink-0 mx-auto sm:mx-0 ${
                isLocked ? "border-[#EF4444]" : "border-[#38BDF8]"
              }`}
            >
              <span className="text-3xl font-extrabold tabular-nums">
                <CountUpNumber value={combined} suffix="%" />
              </span>
              <span className={`text-[10px] font-bold ${isLocked ? "text-[#FCA5A5]" : "text-[#38BDF8]"}`}>
                {isAr ? "الإجمالي" : "Combined"}
              </span>
            </div>
          </div>

          {/* 3 Score Cards */}
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <MotionCard className="bg-white border border-[#BAE6FD] rounded-lg p-5 space-y-1.5 shadow-xs">
              <div className="text-xs font-bold text-[#475569]">{isAr ? "درجة الامتحان (MCQ)" : "MCQ Exam Score"}</div>
              <div className="text-3xl font-extrabold text-[#0B2545] tabular-nums">
                <CountUpNumber value={mcq} suffix="%" />
              </div>
              <div className="text-[11px] font-semibold text-[#0EA5E9]">{isAr ? "الوزن التقديري: 40%" : "Estimated weight: 40%"}</div>
            </MotionCard>
            <MotionCard className="bg-white border border-[#BAE6FD] rounded-lg p-5 space-y-1.5 shadow-xs">
              <div className="text-xs font-bold text-[#475569]">
                {deviceAttempts.length > 1
                  ? isAr ? "متوسط الـ 3 امتحانات العملية" : "3-Exam Practical Average"
                  : isAr ? "درجة الامتحان العملي" : "Practical Exam Score"}
              </div>
              <div className={`text-3xl font-extrabold tabular-nums ${isLocked ? "text-[#DC2626]" : "text-[#0EA5E9]"}`}>
                <CountUpNumber value={practicalAvg} suffix="%" />
              </div>
              <div className={`text-[11px] font-semibold ${isLocked ? "text-[#DC2626]" : "text-[#059669]"}`}>
                {isLocked
                  ? isAr ? "مغلق — أقل من 75%" : "Locked — Below 75%"
                  : isAr ? "ناجح — أعلى من أو يساوي 75%" : "Passed — ≥ 75%"}
              </div>
            </MotionCard>
            <MotionCard className="bg-white border border-[#BAE6FD] rounded-lg p-5 space-y-1.5 shadow-xs">
              <div className="text-xs font-bold text-[#475569]">{isAr ? "حالة التأهيل (شرط 2.5)" : "Exam Eligibility (Min 2.5)"}</div>
              <div className={`text-2xl font-extrabold ${isEligible ? "text-[#059669]" : "text-[#DC2626]"}`}>
                {isEligible ? (isAr ? "مؤهل ✓" : "Eligible ✓") : isAr ? "غير مؤهل" : "Ineligible"}
              </div>
              <div className="text-[11px] text-[#475569] tabular-nums">
                {isAr ? `المعدل التراكمي: ${DEMO_STUDENT.cumulativeRate}` : `Cumulative Rate: ${DEMO_STUDENT.cumulativeRate}`}
              </div>
            </MotionCard>
          </StaggerGrid>

          {/* Practical Exams Summary */}
          {deviceAttempts.length > 1 && (
            <div className="bg-white border border-[#BAE6FD] rounded-lg p-5 space-y-3">
              <div className="text-sm font-extrabold text-[#0B2545]">
                {isAr ? "ملخص نتائج الـ 3 امتحانات العملية (على 3 أيام)" : "Summary of the 3 Practical Exams (Across 3 Days)"}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {deviceAttempts.map((a) => (
                  <div
                    key={a.attempt}
                    className={`p-3 rounded-lg border flex items-center justify-between text-xs ${
                      a.passed
                        ? "bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]"
                        : "bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]"
                    }`}
                  >
                    <div>
                      <div className="font-extrabold">
                        {isAr ? a.dayLabelAr : a.dayLabelEn}
                      </div>
                      <div className="text-[11px] opacity-80" dir="ltr">
                        {a.toothName}
                      </div>
                    </div>
                    <div className="font-extrabold tabular-nums inline-flex items-center gap-1 shrink-0">
                      {a.passed ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                      {a.score}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {/* Go to Student Dashboard CTA */}
          <div className="flex justify-center pt-2">
            <Link
              href="/student"
              className="w-full sm:w-auto justify-center px-7 py-3 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-sm font-extrabold inline-flex items-center gap-2 shadow-sm transition"
            >
              <span>{isAr ? "الذهاب إلى لوحة معلومات الطالب" : "Go to Student Dashboard"}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </StepGuard>
    </AppShell>
  );
}
