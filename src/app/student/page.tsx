"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Clock,
  History,
  Lock,
  QrCode,
  ScanLine,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { StepGuard } from "@/components/StepGuard";
import { AnimatedBar, AnimatedHeading, CountUpNumber, MotionCard, StaggerGrid } from "@/components/MotionPrimitives";
import { useApp } from "@/context/AppContext";
import { ATTEMPT_HISTORY, DEMO_STUDENT, STAGES, WRONG_ANSWERS } from "@/data/mockData";

export default function StudentDashboardPage() {
  const { locale, t, lastExamScore, markStudentVisited } = useApp();
  const isAr = locale === "ar";
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const isEligible = DEMO_STUDENT.cumulativeRate >= 2.5;

  useEffect(() => {
    markStudentVisited();
  }, [markStudentVisited]);

  return (
    <AppShell>
      <StepGuard allowedRoles={["student"]} requireStep="examDone">
      <div className="space-y-5">
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <AnimatedHeading
              text={isAr ? `مرحباً ${DEMO_STUDENT.nameAr}` : `Welcome, ${DEMO_STUDENT.nameEn}`}
              className="text-xl sm:text-2xl font-extrabold text-[#0B2545]"
            />
            <p className="text-xs text-[#475569] mt-0.5">
              {isAr
                ? `${DEMO_STUDENT.universityAr} • ${DEMO_STUDENT.yearAr} • ${DEMO_STUDENT.department}`
                : `${DEMO_STUDENT.universityEn} • ${DEMO_STUDENT.yearEn} • ${DEMO_STUDENT.department}`}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/student/exam"
              className="px-3.5 py-2 rounded-lg bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs font-bold inline-flex items-center gap-1.5 transition"
            >
              <BookOpenCheck className="w-4 h-4" />
              <span>{isAr ? "بدء اختبار MCQ" : "Start MCQ Exam"}</span>
            </Link>
            <Link
              href="/device"
              className="px-3.5 py-2 rounded-lg bg-[#0B2545] hover:bg-[#133563] text-[#38BDF8] text-xs font-bold inline-flex items-center gap-1.5 transition"
            >
              <ScanLine className="w-4 h-4" />
              <span>{isAr ? "محاكي الجهاز" : "Device Simulator"}</span>
            </Link>
          </div>
        </div>

        {/* 4 KPI Cards */}
        <StaggerGrid className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <MotionCard className="bg-white border border-[#BAE6FD] rounded-lg p-4 space-y-2 shadow-xs">
            <div className="text-xs font-bold text-[#475569]">{t.common.cumulativeRate}</div>
            <div className="text-3xl font-extrabold text-[#0B2545] tabular-nums">
              <CountUpNumber value={DEMO_STUDENT.cumulativeRate} decimals={2} />
              <span className="text-xs font-normal text-[#64748B]"> / 4.00</span>
            </div>
            <AnimatedBar percent={(DEMO_STUDENT.cumulativeRate / 4) * 100} color="#38BDF8" />
            <div className={`text-[11px] font-bold ${isEligible ? "text-[#059669]" : "text-[#DC2626]"}`}>
              {isEligible ? t.common.eligible : t.common.ineligible}
            </div>
          </MotionCard>

          <MotionCard className="bg-white border border-[#BAE6FD] rounded-lg p-4 space-y-2 shadow-xs">
            <div className="text-xs font-bold text-[#475569]">{t.common.weightedGpa}</div>
            <div className="text-3xl font-extrabold text-[#0B2545] tabular-nums">
              <CountUpNumber value={DEMO_STUDENT.weightedGpa} decimals={2} />
            </div>
            <div className="text-[11px] text-[#475569]">
              {isAr ? `${DEMO_STUDENT.completedExams} اختبارات مكتملة` : `${DEMO_STUDENT.completedExams} completed exams`}
            </div>
          </MotionCard>

          <MotionCard className="bg-white border border-[#BAE6FD] rounded-lg p-4 space-y-2 shadow-xs">
            <div className="text-xs font-bold text-[#475569]">{t.common.currentStage}</div>
            <div className="text-3xl font-extrabold text-[#0EA5E9]">Stage 2</div>
            <div className="text-[11px] text-[#475569]" dir="ltr">
              Maxillary First Molar
            </div>
          </MotionCard>

          <MotionCard className="bg-white border border-[#BAE6FD] rounded-lg p-4 space-y-2 shadow-xs">
            <div className="text-xs font-bold text-[#475569]">{isAr ? "نتيجة آخر MCQ" : "Latest MCQ Score"}</div>
            <div className="text-3xl font-extrabold text-[#0B2545] tabular-nums">
              <CountUpNumber value={lastExamScore !== null ? lastExamScore : DEMO_STUDENT.mcqMastery} suffix="%" />
            </div>
            <Link href="/student/wrong-answers" className="text-[11px] font-bold text-[#D97706] hover:underline inline-flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" />
              <span>{isAr ? `${WRONG_ANSWERS.length} أخطاء للمراجعة` : `${WRONG_ANSWERS.length} mistakes to review`}</span>
            </Link>
          </MotionCard>
        </StaggerGrid>

        {/* Main Modular Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Stages Card */}
          <div className="lg:col-span-7 bg-white border border-[#BAE6FD] rounded-lg p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-[#0B2545]">
                {isAr ? "المراحل التدريبية (Stage-Gating)" : "Training Stages (Stage-Gating)"}
              </h2>
              <Link href="/student/stages" className="text-xs font-bold text-[#0EA5E9] hover:underline inline-flex items-center gap-1">
                <span>{isAr ? "عرض الكل" : "View All"}</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="space-y-2.5">
              {STAGES.map((st) => (
                <div
                  key={st.id}
                  className={`p-3.5 rounded-lg border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                    st.status === "in_progress"
                      ? "border-[#0EA5E9] bg-[#EEF6FC]"
                      : st.status === "locked"
                        ? "border-[#BAE6FD] bg-[#F8FAFC] opacity-70"
                        : "border-[#BAE6FD] bg-white"
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold text-[#0B2545]">{st.code}</span>
                      <span className="text-xs font-bold text-[#0F172A]">
                        {isAr ? st.titleAr : st.titleEn}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#475569]">{isAr ? st.descAr : st.descEn}</p>
                  </div>

                  {st.status === "passed" && (
                    <span className="px-2.5 py-1 rounded bg-[#ECFDF5] text-[#059669] text-[11px] font-bold inline-flex items-center gap-1 shrink-0 self-start sm:self-center">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {st.score}%
                    </span>
                  )}
                  {st.status === "in_progress" && (
                    <Link
                      href={st.href}
                      className="px-3 py-1.5 rounded-lg bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-[11px] font-bold shrink-0 self-start sm:self-center transition"
                    >
                      {t.common.startNow}
                    </Link>
                  )}
                  {st.status === "locked" && (
                    <span className="px-2.5 py-1 rounded bg-[#E2E8F0] text-[#475569] text-[11px] font-bold inline-flex items-center gap-1 shrink-0 self-start sm:self-center">
                      <Lock className="w-3 h-3" />
                      {t.common.locked}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity + Quick Links */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border border-[#BAE6FD] rounded-lg p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold text-[#0B2545] flex items-center gap-1.5">
                  <History className="w-4 h-4 text-[#0EA5E9]" />
                  <span>{isAr ? "آخر المحاولات" : "Recent Attempts"}</span>
                </h2>
                <Link href="/student/history" className="text-xs font-bold text-[#0EA5E9] hover:underline">
                  {isAr ? "السجل الكامل" : "Full History"}
                </Link>
              </div>
              <div className="space-y-2.5">
                {ATTEMPT_HISTORY.slice(0, 3).map((item) => (
                  <div key={item.id} className="p-3 rounded-lg bg-[#EEF6FC]/60 border border-[#BAE6FD] flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#0B2545] truncate">
                        {isAr ? item.titleAr : item.titleEn}
                      </div>
                      <div className="text-[11px] text-[#475569] flex items-center gap-1 mt-0.5">
                        <Clock className="w-3 h-3" />
                        <span dir="ltr">{item.date}</span>
                      </div>
                    </div>
                    <span className="px-2 py-1 rounded bg-white border border-[#BAE6FD] text-xs font-extrabold text-[#0B2545] tabular-nums shrink-0">
                      {item.score}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="/student/profile"
              className="block rounded-lg bg-[#0B2545] hover:bg-[#133563] text-white p-4 border border-[#1E3A5F] transition"
            >
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <div className="text-xs font-bold text-[#38BDF8]">
                    {isAr ? "رابط الجلسة والبطاقة الجامعية" : "QR Session & Student Card"}
                  </div>
                  <div className="text-sm font-extrabold">#{DEMO_STUDENT.id} — {DEMO_STUDENT.cardStatus}</div>
                </div>
                <QrCode className="w-8 h-8 text-[#38BDF8]" />
              </div>
            </Link>
          </div>
        </div>
      </div>
      </StepGuard>
    </AppShell>
  );
}
