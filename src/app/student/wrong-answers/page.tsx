"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, BookOpenCheck, CheckCircle2, XCircle } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { StepGuard } from "@/components/StepGuard";
import { useApp } from "@/context/AppContext";
import { WRONG_ANSWERS } from "@/data/mockData";

export default function WrongAnswersPage() {
  const { locale } = useApp();
  const isAr = locale === "ar";

  return (
    <AppShell>
      <StepGuard allowedRoles={["student"]} requireStep="examDone">
      <div className="max-w-4xl mx-auto space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-extrabold text-[#0B2545] flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-[#D97706]" />
              <span>{isAr ? "بنك الأخطاء المتكررة والمراجعة" : "Wrong Answers & Review"}</span>
            </h1>
            <p className="text-xs text-[#475569] mt-0.5">
              {isAr
                ? "راجع الأسئلة التي أخطأت فيها مع المصدر العلمي المعتمد قبل المحاولة القادمة."
                : "Review previous mistakes with their scientific source before your next attempt."}
            </p>
          </div>
          <Link
            href="/student/exam"
            className="px-4 py-2 rounded-lg bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs font-bold inline-flex items-center gap-1.5 transition"
          >
            <BookOpenCheck className="w-4 h-4" />
            <span>{isAr ? "اختبار مراجعة سريع" : "Practice Again"}</span>
          </Link>
        </div>

        <div className="space-y-3">
          {WRONG_ANSWERS.map((w) => (
            <div key={w.id} className="bg-white border border-[#BAE6FD] rounded-lg p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded bg-[#E0F2FE] text-[#0369A1] text-[11px] font-bold">
                  {w.topic}
                </span>
                <span className="text-[11px] text-[#64748B]" dir="ltr">{w.date}</span>
              </div>
              <h2 className="text-sm font-extrabold text-[#0B2545]">
                {isAr ? w.questionAr : w.questionEn}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#DC2626] flex items-start gap-2">
                  <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold">{isAr ? "إجابتك السابقة" : "Your Answer"}</div>
                    <div dir="ltr" className="mt-0.5">{w.yourAnswer}</div>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold">{isAr ? "الإجابة الصحيحة" : "Correct Answer"}</div>
                    <div dir="ltr" className="mt-0.5">{w.correctAnswer}</div>
                  </div>
                </div>
              </div>
              <div className="text-[11px] text-[#475569]" dir="ltr">
                Reference Source: <strong className="text-[#0B2545]">{w.source}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
      </StepGuard>
    </AppShell>
  );
}
