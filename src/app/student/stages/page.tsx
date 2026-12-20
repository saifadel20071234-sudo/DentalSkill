"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, Lock, PlayCircle } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { StepGuard } from "@/components/StepGuard";
import { useApp } from "@/context/AppContext";
import { DEMO_STUDENT, STAGES } from "@/data/mockData";

export default function StagesPage() {
  const { locale, t } = useApp();
  const isAr = locale === "ar";

  return (
    <AppShell>
      <StepGuard allowedRoles={["student"]} requireStep="examDone">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-extrabold text-[#0B2545]">
              {isAr ? "خريطة المراحل التدريبية (Stage-Gating)" : "Training Progression & Stage-Gating"}
            </h1>
            <p className="text-xs text-[#475569] mt-0.5">
              {isAr
                ? "في نسخة الإنتاج (V2) يتم التحقق من كل شرط انتقال على الخادم وقاعدة البيانات."
                : "In V2 production, every progression rule is strictly enforced server-side."}
            </p>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-white border border-[#BAE6FD] text-xs font-bold text-[#0B2545] tabular-nums">
            {isAr ? `معدلك الحالي: ${DEMO_STUDENT.cumulativeRate} (الحد الأدنى 2.5)` : `Current Rate: ${DEMO_STUDENT.cumulativeRate} (Min 2.5)`}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {STAGES.map((st) => {
            const isLocked = st.status === "locked";
            const isPassed = st.status === "passed";
            return (
              <div
                key={st.id}
                className={`rounded-lg border p-5 flex flex-col justify-between gap-4 ${
                  st.status === "in_progress"
                    ? "bg-white border-2 border-[#0EA5E9]"
                    : isLocked
                      ? "bg-[#F8FAFC] border-[#BAE6FD] opacity-75"
                      : "bg-white border-[#BAE6FD]"
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded bg-[#E0F2FE] text-[#0369A1] text-[11px] font-extrabold">
                      {st.code}
                    </span>
                    {isPassed && (
                      <span className="text-xs font-bold text-[#059669] inline-flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" />
                        {t.common.passed}
                      </span>
                    )}
                    {st.status === "in_progress" && (
                      <span className="text-xs font-bold text-[#0EA5E9]">{t.common.inProgress}</span>
                    )}
                    {isLocked && (
                      <span className="text-xs font-bold text-[#64748B] inline-flex items-center gap-1">
                        <Lock className="w-3.5 h-3.5" />
                        {t.common.locked}
                      </span>
                    )}
                  </div>

                  <h2 className="text-base font-extrabold text-[#0B2545]">
                    {isAr ? st.titleAr : st.titleEn}
                  </h2>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    {isAr ? st.descAr : st.descEn}
                  </p>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-[#E0F2FE]">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#475569]">
                    <span>{isAr ? "الحد الأدنى للمعدل" : "Min Rate Required"}</span>
                    <span className="tabular-nums font-bold text-[#0B2545]">{st.minRequired.toFixed(1)}</span>
                  </div>
                  {st.score !== undefined && (
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[#475569]">
                      <span>{isAr ? "أعلى درجة" : "Best Score"}</span>
                      <span className="tabular-nums font-bold text-[#059669]">{st.score}%</span>
                    </div>
                  )}
                  {isLocked ? (
                    <div className="w-full py-2 rounded-lg bg-[#E2E8F0] text-[#475569] text-xs font-bold text-center">
                      {isAr ? "مغلقة حتى اجتياز المرحلة السابقة" : "Locked until previous stage passes"}
                    </div>
                  ) : (
                    <Link
                      href={st.href}
                      className="w-full py-2 rounded-lg bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition"
                    >
                      <PlayCircle className="w-4 h-4" />
                      <span>{isPassed ? (isAr ? "مراجعة المرحلة" : "Review Stage") : t.common.startNow}</span>
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      </StepGuard>
    </AppShell>
  );
}
