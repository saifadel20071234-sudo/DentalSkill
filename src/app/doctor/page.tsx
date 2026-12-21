"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BookOpenCheck, CheckCircle2, MessageSquare, RotateCcw, Stethoscope } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { StepGuard } from "@/components/StepGuard";
import { AnimatedHeading, CountUpNumber, MotionCard, StaggerGrid } from "@/components/MotionPrimitives";
import { useApp } from "@/context/AppContext";

export default function DoctorDashboardPage() {
  const { locale, t, students, approveStudent, requestReevalStudent } = useApp();
  const isAr = locale === "ar";
  const [selectedId, setSelectedId] = useState<string>(students[0]?.id ?? "");
  const [noteInput, setNoteInput] = useState("");

  const active = students.find((s) => s.id === selectedId) ?? students[0];
  const pendingCount = students.filter((s) => s.status === "pending").length;
  const eligibleCount = students.filter((s) => s.cumulativeRate >= 2.5).length;

  return (
    <AppShell>
      <StepGuard allowedRoles={["doctor", "admin"]}>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xl font-extrabold text-[#0B2545] flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-[#0EA5E9] shrink-0" />
              <AnimatedHeading
                text={isAr ? "لوحة عضو هيئة التدريس — Doctor-in-the-Loop" : "Faculty Dashboard — Doctor-in-the-Loop"}
                className="text-xl font-extrabold text-[#0B2545]"
              />
            </div>
            <p className="text-xs text-[#475569] mt-0.5">{t.common.advisory}</p>
          </div>
          <Link
            href="/doctor/questions"
            className="px-3.5 py-2 rounded-lg bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs font-bold inline-flex items-center gap-1.5 transition"
          >
            <BookOpenCheck className="w-4 h-4" />
            <span>{isAr ? "إدارة بنك الأسئلة" : "Manage Question Bank"}</span>
          </Link>
        </div>

        {/* KPI Row */}
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <MotionCard className="bg-white border border-[#BAE6FD] rounded-lg p-4 shadow-xs">
            <div className="text-xs font-bold text-[#475569]">{isAr ? "بانتظار الاعتماد" : "Pending Sign-Offs"}</div>
            <div className="text-3xl font-extrabold text-[#D97706] tabular-nums mt-1">
              <CountUpNumber value={pendingCount} />
            </div>
          </MotionCard>
          <MotionCard className="bg-white border border-[#BAE6FD] rounded-lg p-4 shadow-xs">
            <div className="text-xs font-bold text-[#475569]">{isAr ? "توافق الـ AI مع القسم" : "AI–Faculty Calibration"}</div>
            <div className="text-3xl font-extrabold text-[#059669] tabular-nums mt-1">
              <CountUpNumber value={91.4} decimals={1} suffix="%" />
            </div>
          </MotionCard>
          <MotionCard className="bg-white border border-[#BAE6FD] rounded-lg p-4 shadow-xs">
            <div className="text-xs font-bold text-[#475569]">{isAr ? "الطلاب المؤهلون (≥ 2.5)" : "Eligible Students (≥ 2.5)"}</div>
            <div className="text-3xl font-extrabold text-[#0B2545] tabular-nums mt-1">
              <CountUpNumber value={eligibleCount} /> / {students.length}
            </div>
          </MotionCard>
        </StaggerGrid>

        {/* Queue + AI Inspector Side-by-Side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Student Cohort List */}
          <div className="lg:col-span-7 bg-white border border-[#BAE6FD] rounded-lg overflow-hidden">
            <div className="px-4 py-3 border-b border-[#BAE6FD] flex items-center justify-between bg-[#EEF6FC]/60">
              <h2 className="text-sm font-extrabold text-[#0B2545]">
                {isAr ? "قائمة مراجعة عينات النحت والتأهيل" : "Carving Review Queue & Eligibility"}
              </h2>
              <span className="text-[11px] font-bold text-[#475569]">Audit Logged</span>
            </div>
            <div className="divide-y divide-[#E0F2FE]">
              {students.map((st) => {
                const eligible = st.cumulativeRate >= 2.5;
                const isSelected = active?.id === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(st.id);
                      setNoteInput(st.doctorNote || "");
                    }}
                    className={`w-full text-start p-4 transition flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer ${
                      isSelected ? "bg-[#E0F2FE]/60" : "hover:bg-[#EEF6FC]/50"
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-extrabold text-[#0B2545]">
                          {isAr ? st.nameAr : st.nameEn}
                        </span>
                        <span className="text-[11px] font-mono text-[#64748B]">#{st.id}</span>
                        <span className="text-[11px] text-[#475569]">{st.group}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-[11px]">
                        <span
                          className={`px-2 py-0.5 rounded font-bold tabular-nums ${
                            eligible ? "bg-[#ECFDF5] text-[#059669]" : "bg-[#FEF2F2] text-[#DC2626]"
                          }`}
                        >
                          Rate: {st.cumulativeRate.toFixed(2)} {eligible ? "✓" : "(< 2.5)"}
                        </span>
                        <span className="text-[#475569]">
                          AI: <strong className="text-[#0B2545]">{st.latestCarvingScore}%</strong>
                        </span>
                      </div>
                    </div>

                    <div className="shrink-0">
                      {st.status === "approved" && (
                        <span className="px-2.5 py-1 rounded bg-[#ECFDF5] text-[#059669] text-[11px] font-bold">
                          {t.common.approved}
                        </span>
                      )}
                      {st.status === "pending" && (
                        <span className="px-2.5 py-1 rounded bg-[#FFFBEB] text-[#D97706] text-[11px] font-bold">
                          {isAr ? "بانتظار المراجعة" : "Pending"}
                        </span>
                      )}
                      {st.status === "reeval" && (
                        <span className="px-2.5 py-1 rounded bg-[#FEF2F2] text-[#DC2626] text-[11px] font-bold">
                          {isAr ? "إعادة تقييم" : "Re-eval"}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sticky AI Inspector Card */}
          {active && (
            <div className="lg:col-span-5 bg-[#0A192F] text-white border border-[#1E3A5F] rounded-lg p-5 space-y-4">
              <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#1E3A5F]">
                <div>
                  <div className="text-[11px] font-bold text-[#22D3EE]" dir="ltr">
                    AI Carving Inspector • #{active.id}
                  </div>
                  <div className="text-base font-extrabold mt-0.5">{isAr ? active.nameAr : active.nameEn}</div>
                </div>
                <div className="text-2xl font-extrabold text-[#22D3EE] tabular-nums">
                  {active.latestCarvingScore}%
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                {[
                  ["Shape", active.criteria.shape],
                  ["Cusp", active.criteria.cusp],
                  ["Surface", active.criteria.surface],
                  ["Occlusion", active.criteria.occlusion],
                ].map(([k, v]) => (
                  <div key={String(k)} className="p-2.5 rounded-lg bg-[#112240] border border-[#1E3A5F] flex justify-between">
                    <span className="text-[#94A3B8]">{k}</span>
                    <span className="font-extrabold tabular-nums text-white">{v}%</span>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-lg bg-[#112240] border border-[#1E3A5F] text-xs text-[#BAE6FD]">
                {isAr ? active.aiFlagAr : active.aiFlagEn}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#BAE6FD] flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>{isAr ? "ملاحظة الدكتور (تظهر للطالب وتُسجّل في Audit Log)" : "Doctor Note (Visible to Student & Audit Logged)"}</span>
                </label>
                <textarea
                  rows={2}
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder={isAr ? "اكتب ملاحظتك العلمية هنا..." : "Write your feedback note..."}
                  className="w-full rounded-lg bg-[#07111F] border border-[#1E3A5F] px-3 py-2 text-xs text-white focus:border-[#22D3EE] outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => approveStudent(active.id, noteInput)}
                  className="flex-1 py-2.5 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{t.common.approve}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    requestReevalStudent(
                      active.id,
                      noteInput || (isAr ? "يرجى إعادة تصوير العينة بعد التصحيح." : "Please re-scan after adjustment.")
                    )
                  }
                  className="px-3.5 py-2.5 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.common.requestReeval}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      </StepGuard>
    </AppShell>
  );
}
