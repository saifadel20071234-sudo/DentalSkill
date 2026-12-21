"use client";

import React from "react";
import Link from "next/link";
import { ClipboardList, Lock, Play, PlusCircle, ShieldCheck, Square } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { StepGuard } from "@/components/StepGuard";
import { AnimatedHeading, MotionCard, StaggerGrid } from "@/components/MotionPrimitives";
import { useApp } from "@/context/AppContext";

export default function AdminDashboardPage() {
  const { locale, exams, updateExamStatus, grantExtraAttempt, auditLogs } = useApp();
  const isAr = locale === "ar";

  return (
    <AppShell>
      <StepGuard allowedRoles={["admin"]}>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xl font-extrabold text-[#0B2545] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#0EA5E9] shrink-0" />
              <AnimatedHeading
                text={isAr ? "لوحة المسؤول — مركز إدارة الامتحانات" : "Admin Portal — Exam Control Center"}
                className="text-xl font-extrabold text-[#0B2545]"
              />
            </div>
            <p className="text-xs text-[#475569] mt-0.5">
              {isAr
                ? "فتح وغلق الامتحانات ومنح محاولات إضافية مع تسجيل كل إجراء في Audit Log."
                : "Open, close, and grant extra attempts — every action is recorded in Audit Logs."}
            </p>
          </div>
          <Link
            href="/admin/audit-logs"
            className="px-3.5 py-2 rounded-lg bg-[#0B2545] hover:bg-[#133563] text-white text-xs font-bold inline-flex items-center gap-1.5 transition"
          >
            <ClipboardList className="w-4 h-4 text-[#38BDF8]" />
            <span>{isAr ? `سجل التدقيق (${auditLogs.length})` : `Audit Logs (${auditLogs.length})`}</span>
          </Link>
        </div>

        {/* Exam Control Cards */}
        <StaggerGrid className="space-y-3">
          {exams.map((ex) => {
            const badgeColor =
              ex.status === "Open"
                ? "bg-[#ECFDF5] text-[#059669]"
                : ex.status === "Scheduled"
                  ? "bg-[#E0F2FE] text-[#0369A1]"
                  : "bg-[#F1F5F9] text-[#475569]";
            return (
              <MotionCard
                key={ex.id}
                className="bg-white border border-[#BAE6FD] rounded-lg p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-bold text-[#0EA5E9]">{ex.id}</span>
                    <h2 className="text-sm font-extrabold text-[#0B2545]">
                      {isAr ? ex.titleAr : ex.titleEn}
                    </h2>
                    <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${badgeColor}`}>
                      {ex.status}
                    </span>
                  </div>
                  <div className="text-xs text-[#475569]">
                    {ex.scope} • <span dir="ltr">{ex.window}</span>
                  </div>
                  <div className="text-[11px] font-semibold text-[#0369A1]">
                    {isAr
                      ? `محاولات إضافية ممنوحة: ${ex.extraAttemptsGranted}`
                      : `Extra attempts granted: ${ex.extraAttemptsGranted}`}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => updateExamStatus(ex.id, "Open")}
                    className="px-3 py-1.5 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Open Now</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => updateExamStatus(ex.id, "Closed")}
                    className="px-3 py-1.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition"
                  >
                    <Square className="w-3 h-3" />
                    <span>Close Now</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => grantExtraAttempt(ex.id)}
                    className="px-3 py-1.5 rounded-lg border border-[#0EA5E9] bg-[#EEF6FC] hover:bg-[#E0F2FE] text-[#0369A1] text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>+1 Attempt</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => updateExamStatus(ex.id, "Archived")}
                    className="px-3 py-1.5 rounded-lg border border-[#BAE6FD] text-[#475569] text-xs font-bold inline-flex items-center gap-1 cursor-pointer hover:bg-[#F8FAFC]"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Archive</span>
                  </button>
                </div>
              </MotionCard>
            );
          })}
        </StaggerGrid>
      </div>
      </StepGuard>
    </AppShell>
  );
}
