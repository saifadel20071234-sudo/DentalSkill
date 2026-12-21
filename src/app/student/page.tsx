"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, ScanLine } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { StepGuard } from "@/components/StepGuard";
import {
  AnimatedBar,
  AnimatedHeading,
  CountUpNumber,
  MotionCard,
  StaggerGrid,
} from "@/components/MotionPrimitives";
import { useApp } from "@/context/AppContext";
import { DEMO_STUDENT, WRONG_ANSWERS } from "@/data/mockData";

export default function StudentDashboardPage() {
  const { locale, t, lastExamScore, markStudentVisited } = useApp();
  const isAr = locale === "ar";
  const isEligible = DEMO_STUDENT.cumulativeRate >= 2.5;

  useEffect(() => {
    markStudentVisited();
  }, [markStudentVisited]);

  return (
    <AppShell>
      <StepGuard allowedRoles={["student"]} requireStep="deviceDone">
        <div className="space-y-6">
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
            <Link
              href="/device"
              className="px-4 py-2.5 rounded-lg bg-[#0B2545] hover:bg-[#133563] text-[#38BDF8] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition self-start sm:self-auto"
            >
              <ScanLine className="w-4 h-4" />
              <span>{isAr ? "محاكي الجهاز" : "Device Simulator"}</span>
            </Link>
          </div>

          {/* 4 KPI Cards */}
          <StaggerGrid className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5">
            <MotionCard className="bg-white border border-[#BAE6FD] rounded-xl p-3.5 sm:p-5 space-y-2 sm:space-y-2.5 shadow-xs">
              <div className="text-[11px] sm:text-xs font-bold text-[#475569]">{t.common.cumulativeRate}</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] tabular-nums">
                <CountUpNumber value={DEMO_STUDENT.cumulativeRate} decimals={2} />
                <span className="text-[11px] sm:text-xs font-normal text-[#64748B]"> / 4.00</span>
              </div>
              <AnimatedBar percent={(DEMO_STUDENT.cumulativeRate / 4) * 100} color="#38BDF8" />
              <div className={`text-[10px] sm:text-[11px] font-bold ${isEligible ? "text-[#059669]" : "text-[#DC2626]"}`}>
                {isEligible ? t.common.eligible : t.common.ineligible}
              </div>
            </MotionCard>

            <MotionCard className="bg-white border border-[#BAE6FD] rounded-xl p-3.5 sm:p-5 space-y-2 sm:space-y-2.5 shadow-xs">
              <div className="text-[11px] sm:text-xs font-bold text-[#475569]">{t.common.weightedGpa}</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] tabular-nums">
                <CountUpNumber value={DEMO_STUDENT.weightedGpa} decimals={2} />
              </div>
              <div className="text-[10px] sm:text-[11px] text-[#475569]">
                {isAr ? `${DEMO_STUDENT.completedExams} اختبارات مكتملة` : `${DEMO_STUDENT.completedExams} completed exams`}
              </div>
            </MotionCard>

            <MotionCard className="bg-white border border-[#BAE6FD] rounded-xl p-3.5 sm:p-5 space-y-2 sm:space-y-2.5 shadow-xs">
              <div className="text-[11px] sm:text-xs font-bold text-[#475569]">{t.common.currentStage}</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#0EA5E9]">Stage 2</div>
              <div className="text-[10px] sm:text-[11px] text-[#475569]" dir="ltr">
                Maxillary First Molar
              </div>
            </MotionCard>

            <MotionCard className="bg-white border border-[#BAE6FD] rounded-xl p-3.5 sm:p-5 space-y-2 sm:space-y-2.5 shadow-xs">
              <div className="text-[11px] sm:text-xs font-bold text-[#475569]">{isAr ? "نتيجة آخر MCQ" : "Latest MCQ Score"}</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] tabular-nums">
                <CountUpNumber value={lastExamScore !== null ? lastExamScore : DEMO_STUDENT.mcqMastery} suffix="%" />
              </div>
              <Link
                href="/student/wrong-answers"
                className="text-[10px] sm:text-[11px] font-bold text-[#D97706] hover:underline inline-flex items-center gap-1"
              >
                <AlertTriangle className="w-3 h-3" />
                <span>{isAr ? `${WRONG_ANSWERS.length} أخطاء للمراجعة` : `${WRONG_ANSWERS.length} mistakes to review`}</span>
              </Link>
            </MotionCard>
          </StaggerGrid>
        </div>
      </StepGuard>
    </AppShell>
  );
}
