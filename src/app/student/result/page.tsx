"use client";

import React from "react";
import Link from "next/link";
import { Award, CheckCircle2, Lock, RotateCcw, ShieldCheck, XCircle } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { StepGuard } from "@/components/StepGuard";
import { useApp } from "@/context/AppContext";
import { DEMO_STUDENT } from "@/data/mockData";

export default function StudentResultPage() {
  const {
    locale,
    lastExamScore,
    deviceScore,
    deviceAttempts,
    deviceStatus,
    students,
    resetStudentJourney,
  } = useApp();
  const isAr = locale === "ar";

  const mcq = lastExamScore ?? DEMO_STUDENT.mcqMastery;
  const practical = deviceScore ?? 0;
  const combined = Math.round(mcq * 0.4 + practical * 0.6);
  const myRecord = students.find((s) => s.id === DEMO_STUDENT.id);
  const isEligible = DEMO_STUDENT.cumulativeRate >= 2.5;
  const isLocked = deviceStatus === "locked";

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
                      ? "الخطوة 5 من 5 — راسب عملي (تم إغلاق العملي)"
                      : "Step 5 of 5 — Failed Practical (Locked)"
                    : isAr
                      ? "الخطوة 5 من 5 — النتيجة النهائية للطالب"
                      : "Step 5 of 5 — Final Student Result"}
                </span>
              </div>
              <h1 className="text-2xl font-extrabold">
                {isAr ? DEMO_STUDENT.nameAr : DEMO_STUDENT.nameEn}
              </h1>
              <p className="text-xs text-white/80">
                {isLocked
                  ? isAr
                    ? `الرقم الجامعي #${DEMO_STUDENT.id} • استُنفدت المحاولات الثلاث دون بلوغ النسبة المطلوبة — يمكنك طلب محاولة إضافية من الدكتور أو الأدمن.`
                    : `Student ID #${DEMO_STUDENT.id} • All 3 attempts exhausted. Contact your Doctor or Admin for an exceptional attempt.`
                  : isAr
                    ? `الرقم الجامعي #${DEMO_STUDENT.id} • تم اجتياز الامتحان النظري والتقييم العملي بعد النحت بنجاح.`
                    : `Student ID #${DEMO_STUDENT.id} • Passed theoretical exam and post-carving practical evaluation.`}
              </p>
            </div>
            <div
              className={`w-28 h-28 rounded-full border-[6px] bg-[#07111F] flex flex-col items-center justify-center shrink-0 ${
                isLocked ? "border-[#EF4444]" : "border-[#38BDF8]"
              }`}
            >
              <span className="text-3xl font-extrabold tabular-nums">{combined}%</span>
              <span className={`text-[10px] font-bold ${isLocked ? "text-[#FCA5A5]" : "text-[#38BDF8]"}`}>
                {isAr ? "الإجمالي" : "Combined"}
              </span>
            </div>
          </div>

          {/* 3 Score Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white border border-[#BAE6FD] rounded-lg p-5 space-y-1.5">
              <div className="text-xs font-bold text-[#475569]">{isAr ? "درجة الامتحان (MCQ)" : "MCQ Exam Score"}</div>
              <div className="text-3xl font-extrabold text-[#0B2545] tabular-nums">{mcq}%</div>
              <div className="text-[11px] font-semibold text-[#0EA5E9]">{isAr ? "الوزن التقديري: 40%" : "Estimated weight: 40%"}</div>
            </div>
            <div className="bg-white border border-[#BAE6FD] rounded-lg p-5 space-y-1.5">
              <div className="text-xs font-bold text-[#475569]">{isAr ? "أفضل محاولة بالجهاز العملي" : "Best Practical Attempt"}</div>
              <div className={`text-3xl font-extrabold tabular-nums ${isLocked ? "text-[#DC2626]" : "text-[#0EA5E9]"}`}>
                {practical}%
              </div>
              <div className={`text-[11px] font-semibold ${isLocked ? "text-[#DC2626]" : "text-[#059669]"}`}>
                {isLocked
                  ? isAr ? "راسب — مغلق بعد 3 محاولات" : "Failed — Locked (3/3)"
                  : isAr
                    ? `ناجح (${deviceAttempts.length || 1} محاولة)`
                    : `Passed (${deviceAttempts.length || 1} attempt)`}
              </div>
            </div>
            <div className="bg-white border border-[#BAE6FD] rounded-lg p-5 space-y-1.5">
              <div className="text-xs font-bold text-[#475569]">{isAr ? "حالة التأهيل (شرط 2.5)" : "Exam Eligibility (Min 2.5)"}</div>
              <div className={`text-2xl font-extrabold ${isEligible ? "text-[#059669]" : "text-[#DC2626]"}`}>
                {isEligible ? (isAr ? "مؤهل ✓" : "Eligible ✓") : isAr ? "غير مؤهل" : "Ineligible"}
              </div>
              <div className="text-[11px] text-[#475569] tabular-nums">
                {isAr ? `المعدل التراكمي: ${DEMO_STUDENT.cumulativeRate}` : `Cumulative Rate: ${DEMO_STUDENT.cumulativeRate}`}
              </div>
            </div>
          </div>

          {/* Recorded Practical Attempts Summary */}
          {deviceAttempts.length > 0 && (
            <div className="bg-white border border-[#BAE6FD] rounded-lg p-5 space-y-3">
              <div className="text-sm font-extrabold text-[#0B2545]">
                {isAr ? "ملخص محاولات فحص السن بعد النحت" : "Post-Carving Device Attempts Summary"}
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
                        {isAr ? `المحاولة ${a.attempt}` : `Attempt ${a.attempt}`}
                      </div>
                      <div className="text-[11px] tabular-nums opacity-80">
                        {isAr ? `المطلوب: ${a.threshold}%` : `Target: ${a.threshold}%`}
                      </div>
                    </div>
                    <div className="font-extrabold tabular-nums inline-flex items-center gap-1">
                      {a.passed ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                      {a.score}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Doctor Approval / Escalation Status */}
          <div className="bg-white border border-[#BAE6FD] rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-sm font-extrabold text-[#0B2545] flex items-center gap-2">
                {isLocked ? (
                  <Lock className="w-5 h-5 text-[#DC2626]" />
                ) : myRecord?.status === "approved" ? (
                  <CheckCircle2 className="w-5 h-5 text-[#059669]" />
                ) : (
                  <ShieldCheck className="w-5 h-5 text-[#0EA5E9]" />
                )}
                <span>
                  {isLocked
                    ? isAr ? "مطلوب قرار الدكتور / الأدمن لفتح محاولة إضافية" : "Doctor / Admin Decision Needed for Extra Attempt"
                    : myRecord?.status === "approved"
                      ? isAr ? "تم اعتماد الدرجة رسمياً من الدكتور" : "Grade Officially Approved by Doctor"
                      : myRecord?.status === "reeval"
                        ? isAr ? "طلب الدكتور إعادة تقييم العينة" : "Doctor Requested Re-evaluation"
                        : isAr ? "بانتظار مراجعة واعتماد الدكتور النهائي" : "Pending Final Doctor Sign-Off"}
                </span>
              </div>
              <p className="text-xs text-[#475569]">
                {isLocked
                  ? isAr
                    ? "تم إغلاق الجهاز العملي تلقائياً بعد المحاولة الثالثة. يمكن للأدمن منح محاولة استثنائية من لوحة التحكم."
                    : "The device locked automatically after Attempt 3. Admin can grant an exceptional attempt from the Admin Console."
                  : myRecord?.doctorNote ||
                    (isAr
                      ? "تقييم الذكاء الاصطناعي استرشادي، وتظهر ملاحظات الدكتور هنا فور اعتمادها من حساب الدكتور."
                      : "AI score is advisory. Doctor notes appear here once approved from the Doctor portal.")}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <Link
                href="/student/exam"
                onClick={resetStudentJourney}
                className="px-4 py-2 rounded-lg border border-[#BAE6FD] bg-[#EEF6FC] hover:bg-[#E0F2FE] text-[#0B2545] text-xs font-bold inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isAr ? "إعادة التجربة من الامتحان" : "Restart from Exam"}</span>
              </Link>
              <Link
                href="/student"
                className="px-4 py-2 rounded-lg bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs font-bold"
              >
                {isAr ? "العودة للوحة الطالب" : "Student Dashboard"}
              </Link>
            </div>
          </div>
        </div>
      </StepGuard>
    </AppShell>
  );
}
