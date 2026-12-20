"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, CreditCard, ScanLine, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { StepGuard } from "@/components/StepGuard";
import { useApp } from "@/context/AppContext";
import { DEMO_STUDENT } from "@/data/mockData";

export default function DeviceSimulatorPage() {
  const { locale, completeDevice, authRole } = useApp();
  const isAr = locale === "ar";
  const [screen, setScreen] = useState<1 | 2 | 3 | 4>(2);

  const goToResult = () => {
    completeDevice(92);
    setScreen(4);
  };

  const tabs: { id: 1 | 2 | 3 | 4; label: string }[] = [
    { id: 1, label: isAr ? "1. تسجيل الدخول" : "1. Login" },
    { id: 2, label: isAr ? "2. أثناء التدريب" : "2. During Training" },
    { id: 3, label: isAr ? "3. تنبيه خطأ فوري" : "3. Error Alert" },
    { id: 4, label: isAr ? "4. عرض النتيجة" : "4. Result Display" },
  ];

  return (
    <AppShell>
      <StepGuard allowedRoles={["student", "doctor", "admin"]} requireStep="studentVisited">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-extrabold text-[#0B2545]">
              {isAr ? "محاكي شاشات الجهاز العملي (4 شاشات)" : "DentalSkill Device Simulator (4 Screens)"}
            </h1>
            <p className="text-xs text-[#475569] mt-0.5">
              {isAr
                ? "نفس الشاشة المدمجة في الجهاز ثلاثي الأبعاد والبوستر — اختبر تسلسل التدريب العملي بالكامل."
                : "Matching the countertop unit screen from the proposal & poster — test all 4 device screens."}
            </p>
          </div>
          <Link
            href="/doctor"
            className="px-3.5 py-2 rounded-lg border border-[#BAE6FD] bg-white hover:bg-[#E0F2FE] text-xs font-bold text-[#0B2545] transition"
          >
            {isAr ? "عرض النتيجة في لوحة الدكتور ↗" : "View in Doctor Portal ↗"}
          </Link>
        </div>

        {/* Dark Navy-Slate Device Canvas */}
        <div className="rounded-xl bg-[#0A192F] border border-[#1E3A5F] text-white p-4 sm:p-6 shadow-lg space-y-5">
          {/* Device Top Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1E3A5F]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#133563] border border-[#22D3EE]/40 flex items-center justify-center text-[#22D3EE]">
                <ScanLine className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-[#22D3EE]" dir="ltr">
                  Dental Skill AI — Countertop Unit
                </div>
                <div className="text-[11px] text-[#94A3B8]">
                  {isAr ? "الكاميرا الذكية + 3D Scanner (وضع المحاكاة)" : "Smart Camera + 3D Scanner (Simulation Mode)"}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {tabs.map((tb) => (
                <button
                  key={tb.id}
                  type="button"
                  onClick={() => (tb.id === 4 ? goToResult() : setScreen(tb.id))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                    screen === tb.id
                      ? "bg-[#22D3EE] text-[#07111F]"
                      : "bg-[#112240] text-[#BAE6FD]/80 border border-[#1E3A5F] hover:text-white"
                  }`}
                >
                  {tb.label}
                </button>
              ))}
            </div>
          </div>

          {/* Screen 1: Device Login */}
          {screen === 1 && (
            <div className="max-w-sm mx-auto py-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-xl bg-[#133563] border border-[#22D3EE]/50 mx-auto flex items-center justify-center text-[#22D3EE]">
                <CreditCard className="w-7 h-7" />
              </div>
              <h2 className="text-xl font-extrabold">{isAr ? "مرحباً بك في جهاز DentalSkill" : "Welcome to DentalSkill Device"}</h2>
              <div className="space-y-2.5 text-start text-xs">
                <div className="p-3 rounded-lg bg-[#112240] border border-[#1E3A5F] flex justify-between">
                  <span className="text-[#94A3B8]">{isAr ? "الرقم الجامعي" : "Student ID"}</span>
                  <span className="font-mono font-bold text-white">{DEMO_STUDENT.id}</span>
                </div>
                <div className="p-3 rounded-lg bg-[#112240] border border-[#1E3A5F] flex justify-between">
                  <span className="text-[#94A3B8]">{isAr ? "حالة البطاقة" : "Training Card"}</span>
                  <span className="font-bold text-[#34D399]">Verified ✓</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setScreen(2)}
                className="w-full py-2.5 rounded-lg bg-[#22D3EE] text-[#07111F] text-sm font-extrabold cursor-pointer hover:bg-[#38BDF8] transition"
              >
                {isAr ? "بدء التدريب العملي" : "Start Practical Session"}
              </button>
            </div>
          )}

          {/* Screen 2: During Training */}
          {screen === 2 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center py-2">
              <div className="lg:col-span-3 space-y-2">
                {["Training", "Analysis", "Results", "Reports"].map((m, i) => (
                  <div
                    key={m}
                    className={`p-3 rounded-lg text-xs font-bold border ${
                      i === 0
                        ? "bg-[#0EA5E9] border-[#38BDF8] text-white"
                        : "bg-[#112240] border-[#1E3A5F] text-[#94A3B8]"
                    }`}
                  >
                    {m}
                  </div>
                ))}
              </div>

              <div className="lg:col-span-4 bg-[#07111F] border border-[#22D3EE]/30 rounded-xl p-6 text-center space-y-3">
                <div className="text-[11px] font-bold text-[#22D3EE]" dir="ltr">
                  3D Reference Overlay • Molar
                </div>
                <svg viewBox="0 0 80 80" className="w-28 h-28 mx-auto stroke-[#38BDF8] fill-none" strokeWidth="2.2">
                  <path d="M22 20 C22 10, 38 10, 40 18 C42 10, 58 10, 58 20 C62 34, 56 48, 52 66 C48 66, 44 48, 40 48 C36 48, 32 66, 28 66 C24 48, 18 34, 22 20 Z" />
                  <path d="M26 24 Q40 31 54 24" stroke="#F59E0B" strokeDasharray="3 2" />
                </svg>
                <div className="text-xs text-[#94A3B8]">
                  {isAr ? "Maxillary First Molar — نحت بالشمع" : "Maxillary First Molar — Wax Carving"}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-3.5">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-extrabold">
                    {isAr ? "المؤشرات الحية أثناء النحت" : "Live Carving Metrics"}
                  </h2>
                  <span className="text-xs font-mono font-bold text-[#22D3EE]">84% Live</span>
                </div>
                {[
                  { label: "Shape", value: 85, color: "#38BDF8" },
                  { label: "Cusp", value: 78, color: "#F59E0B" },
                  { label: "Surface", value: 90, color: "#34D399" },
                  { label: "Occlusion", value: 84, color: "#22D3EE" },
                ].map((m) => (
                  <div key={m.label} className="space-y-1">
                    <div className="flex justify-between text-xs font-bold">
                      <span>{m.label}</span>
                      <span className="tabular-nums" style={{ color: m.color }}>
                        {m.value}%
                      </span>
                    </div>
                    <div className="h-2 bg-[#112240] rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${m.value}%`, background: m.color }} />
                    </div>
                  </div>
                ))}
                <div className="flex flex-wrap gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setScreen(3)}
                    className="px-4 py-2 rounded-lg bg-[#F59E0B] text-[#07111F] text-xs font-extrabold cursor-pointer"
                  >
                    {isAr ? "محاكاة تنبيه خطأ" : "Trigger Error Alert"}
                  </button>
                  <button
                    type="button"
                    onClick={goToResult}
                    className="px-4 py-2 rounded-lg bg-[#22D3EE] text-[#07111F] text-xs font-extrabold cursor-pointer"
                  >
                    {isAr ? "إنهاء وعرض النتيجة" : "Finish & View Result"}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Screen 3: Error Alert */}
          {screen === 3 && (
            <div className="max-w-xl mx-auto py-6 space-y-4">
              <div className="p-5 rounded-xl bg-[#451A03]/70 border-2 border-[#F59E0B] space-y-3">
                <div className="flex items-center gap-2.5 text-[#FBBF24] font-extrabold text-base">
                  <AlertTriangle className="w-6 h-6 shrink-0" />
                  <span>
                    {isAr ? "تنبيه فوري: يوجد خطأ في شكل الحدبة (Cusp)" : "Instant Alert: Cusp Shape Deviation Detected"}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#FEF3C7] leading-relaxed">
                  {isAr
                    ? "يجب أن تكون الحدبة الـ Mesiolingual أكثر تحديداً من جهة البروز، وعمق الأخدود المركزي (Central Groove) أقل من النموذج المرجعي."
                    : "The Mesiolingual cusp requires sharper prominence definition, and the Central Groove depth is shallower than the 3D anatomical reference."}
                </p>
                <div className="p-3 rounded-lg bg-black/30 text-xs text-[#FDE68A]">
                  <strong>{isAr ? "طريقة التصحيح المقترحة:" : "How to Correct:"}</strong>{" "}
                  {isAr
                    ? "استخدم أداة النحت برفق لتحديد المنحدر الداخلي للحدبة ثم أعد الفحص بالماسح."
                    : "Refine the inner incline gently with the carving instrument, then re-scan."}
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setScreen(2)}
                  className="px-5 py-2.5 rounded-lg bg-[#22D3EE] text-[#07111F] text-xs font-extrabold cursor-pointer"
                >
                  {isAr ? "تصحيح ومتابعة التدريب" : "Resume & Continue Training"}
                </button>
              </div>
            </div>
          )}

          {/* Screen 4: Result Display */}
          {screen === 4 && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center py-4">
              <div className="md:col-span-4 text-center space-y-3">
                <div className="w-32 h-32 rounded-full border-[6px] border-[#22D3EE] mx-auto flex flex-col items-center justify-center bg-[#07111F]">
                  <span className="text-4xl font-extrabold tabular-nums">92%</span>
                  <span className="text-[11px] font-bold text-[#38BDF8]">Accuracy</span>
                </div>
                <div className="text-xs font-bold text-[#34D399] inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{isAr ? "تقييم AI استرشادي — بانتظار اعتماد الدكتور" : "Advisory AI Score — Pending Doctor Review"}</span>
                </div>
              </div>

              <div className="md:col-span-8 space-y-2.5">
                <h2 className="text-sm font-extrabold text-white mb-2">
                  {isAr ? "تفاصيل الأداء ونقاط التحسين" : "Performance Breakdown & Improvement Tips"}
                </h2>
                {[
                  { label: "Shape & Proportions", status: isAr ? "ممتاز ✓" : "Passed ✓", ok: true },
                  { label: "Cusp Definition", status: isAr ? "يحتاج تحديد أدق" : "Needs Refinement", ok: false },
                  { label: "Surface Quality", status: isAr ? "ممتاز ✓" : "Passed ✓", ok: true },
                  { label: "Occlusion Alignment", status: isAr ? "ممتاز ✓" : "Passed ✓", ok: true },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="p-3 rounded-lg bg-[#112240] border border-[#1E3A5F] flex items-center justify-between text-xs"
                  >
                    <span className="font-semibold text-[#E5E7EB]">{row.label}</span>
                    <span className={`font-bold inline-flex items-center gap-1 ${row.ok ? "text-[#34D399]" : "text-[#FBBF24]"}`}>
                      {row.ok ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
                      {row.status}
                    </span>
                  </div>
                ))}
                {authRole === "student" && (
                  <div className="pt-3 flex justify-end">
                    <Link
                      href="/student/result"
                      className="px-5 py-2.5 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-extrabold transition"
                    >
                      {isAr ? "عرض النتيجة النهائية للطالب (الخطوة 5) ←" : "View Final Student Result (Step 5) →"}
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      </StepGuard>
    </AppShell>
  );
}
