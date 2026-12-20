"use client";

import React from "react";
import { CreditCard, Mail, QrCode, ShieldCheck, User } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { StepGuard } from "@/components/StepGuard";
import { useApp } from "@/context/AppContext";
import { DEMO_STUDENT } from "@/data/mockData";

export default function StudentProfilePage() {
  const { locale } = useApp();
  const isAr = locale === "ar";

  return (
    <AppShell>
      <StepGuard allowedRoles={["student"]} requireStep="examDone">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Profile Card */}
        <div className="md:col-span-7 bg-white border border-[#BAE6FD] rounded-lg p-6 space-y-5">
          <div className="flex items-center gap-4 pb-4 border-b border-[#E0F2FE]">
            <div className="w-14 h-14 rounded-full bg-[#0B2545] text-[#38BDF8] flex items-center justify-center text-lg font-extrabold shrink-0">
              SA
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-[#0B2545]">
                {isAr ? DEMO_STUDENT.nameAr : DEMO_STUDENT.nameEn}
              </h1>
              <div className="text-xs text-[#475569]">
                {isAr ? DEMO_STUDENT.universityAr : DEMO_STUDENT.universityEn}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-[#EEF6FC] border border-[#BAE6FD] space-y-1">
              <div className="text-[#475569] flex items-center gap-1.5 font-semibold">
                <User className="w-3.5 h-3.5 text-[#0EA5E9]" />
                <span>{isAr ? "الرقم الجامعي" : "Student ID"}</span>
              </div>
              <div className="text-sm font-extrabold text-[#0B2545] tabular-nums" dir="ltr">
                #{DEMO_STUDENT.id}
              </div>
            </div>
            <div className="p-3 rounded-lg bg-[#EEF6FC] border border-[#BAE6FD] space-y-1">
              <div className="text-[#475569] flex items-center gap-1.5 font-semibold">
                <CreditCard className="w-3.5 h-3.5 text-[#0EA5E9]" />
                <span>{isAr ? "بطاقة التدريب" : "Training Card"}</span>
              </div>
              <div className="text-sm font-extrabold text-[#059669]">{DEMO_STUDENT.cardStatus}</div>
            </div>
            <div className="p-3 rounded-lg bg-[#EEF6FC] border border-[#BAE6FD] space-y-1 sm:col-span-2">
              <div className="text-[#475569] flex items-center gap-1.5 font-semibold">
                <Mail className="w-3.5 h-3.5 text-[#0EA5E9]" />
                <span>{isAr ? "البريد الجامعي" : "University Email"}</span>
              </div>
              <div className="text-sm font-bold text-[#0B2545]" dir="ltr">
                {DEMO_STUDENT.email}
              </div>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-[#E0F2FE] border border-[#38BDF8]/40 text-xs text-[#0369A1] flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              {isAr
                ? "ملاحظة خصوصية: رمز الـ QR يُستخدم لربط الجلسة بجهاز المعمل فقط ولا يُغني عن كلمة المرور."
                : "Privacy note: The QR code binds lab device sessions only and never replaces your password."}
            </span>
          </div>
        </div>

        {/* QR Device Session Card */}
        <div className="md:col-span-5 bg-[#0B2545] text-white border border-[#1E3A5F] rounded-lg p-6 flex flex-col items-center justify-center text-center space-y-4">
          <div className="text-xs font-bold text-[#38BDF8] uppercase tracking-wider">
            {isAr ? "رمز ربط جهاز المعمل" : "Lab Device Session QR"}
          </div>
          <div className="w-44 h-44 rounded-xl bg-white p-4 flex items-center justify-center">
            <QrCode className="w-32 h-32 text-[#0B2545]" />
          </div>
          <div className="space-y-1">
            <div className="text-sm font-extrabold" dir="ltr">SESSION: DS-{DEMO_STUDENT.id}-DEMO</div>
            <p className="text-[11px] text-white/70">
              {isAr ? "امسح الرمز أمام كاميرا الجهاز لبدء جلسة النحت العملية" : "Scan at the countertop device to link your carving session"}
            </p>
          </div>
        </div>
      </div>
      </StepGuard>
    </AppShell>
  );
}
