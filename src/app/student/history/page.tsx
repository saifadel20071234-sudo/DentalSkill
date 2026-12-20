"use client";

import React from "react";
import { BookOpenCheck, Clock, History, ScanLine } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { StepGuard } from "@/components/StepGuard";
import { useApp } from "@/context/AppContext";
import { ATTEMPT_HISTORY, DEMO_STUDENT } from "@/data/mockData";

export default function PerformanceHistoryPage() {
  const { locale } = useApp();
  const isAr = locale === "ar";

  return (
    <AppShell>
      <StepGuard allowedRoles={["student"]} requireStep="examDone">
      <div className="max-w-4xl mx-auto space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-extrabold text-[#0B2545] flex items-center gap-2">
              <History className="w-5 h-5 text-[#0EA5E9]" />
              <span>{isAr ? "السجل الزمني للأداء والتطور" : "Performance History & Timeline"}</span>
            </h1>
            <p className="text-xs text-[#475569] mt-0.5">
              {isAr
                ? "مع كل محاولة، يتحسن مستوى الطالب — توثيق كامل لاختبارات MCQ وتدريب النحت."
                : "With every attempt, the student gets better — complete MCQ & carving log."}
            </p>
          </div>
          <div className="px-3.5 py-2 rounded-lg bg-[#0B2545] text-white text-xs font-bold tabular-nums">
            {isAr ? `المعدل التراكمي: ${DEMO_STUDENT.cumulativeRate}` : `Cumulative Rate: ${DEMO_STUDENT.cumulativeRate}`}
          </div>
        </div>

        <div className="space-y-3">
          {ATTEMPT_HISTORY.map((item) => {
            const color =
              item.score >= 85 ? "bg-[#059669]" : item.score >= 70 ? "bg-[#0EA5E9]" : "bg-[#D97706]";
            return (
              <div
                key={item.id}
                className="bg-white border border-[#BAE6FD] rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center shrink-0">
                    {item.type === "Carving" ? <ScanLine className="w-5 h-5" /> : <BookOpenCheck className="w-5 h-5" />}
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-sm font-extrabold text-[#0B2545]">
                        {isAr ? item.titleAr : item.titleEn}
                      </h2>
                      <span className="px-2 py-0.5 rounded bg-[#EEF6FC] border border-[#BAE6FD] text-[10px] font-bold text-[#0369A1]">
                        {item.type}
                      </span>
                    </div>
                    <p className="text-xs text-[#475569]">{isAr ? item.noteAr : item.noteEn}</p>
                    <div className="text-[11px] text-[#64748B] flex items-center gap-1" dir="ltr">
                      <Clock className="w-3 h-3" />
                      <span>{item.date}</span>
                    </div>
                  </div>
                </div>
                <div className={`px-3 py-1.5 rounded-lg text-white text-sm font-extrabold tabular-nums shrink-0 self-start sm:self-center ${color}`}>
                  {item.score}%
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
