"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { CreditCard, KeyRound, ShieldCheck, Stethoscope, User } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { BrandLogo } from "@/components/BrandLogo";
import { useApp } from "@/context/AppContext";

export default function LoginPage() {
  const { locale } = useApp();
  const isAr = locale === "ar";
  const router = useRouter();
  const [studentId, setStudentId] = useState("2024189");
  const [password, setPassword] = useState("••••••••");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentId.trim() || !password.trim()) {
      setError(isAr ? "برجاء إدخال الرقم الجامعي وكلمة المرور." : "Please enter your University ID and password.");
      return;
    }
    setError("");
    router.push("/student");
  };

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto py-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
        {/* Info Panel */}
        <div className="md:col-span-5 rounded-lg bg-[#0B2545] text-white p-6 flex flex-col justify-between border border-[#1E3A5F]">
          <div className="space-y-4">
            <BrandLogo dark />
            <h1 className="text-xl font-extrabold leading-snug pt-2">
              {isAr ? "بوابة الدخول الموحدة لتدريب طب الأسنان" : "Unified Dental Training Access Portal"}
            </h1>
            <p className="text-xs text-white/75 leading-relaxed">
              {isAr
                ? "استخدم الرقم الجامعي وكلمة المرور للدخول. رمز الـ QR وبطاقة الطالب يُستخدمان لربط الجلسة بجهاز المعمل فقط وليس كوسيلة دخول وحيدة."
                : "Sign in using your University ID and password. QR codes and training cards bind lab device sessions only and do not replace passwords."}
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#1E3A5F] space-y-2 text-[11px] text-[#BAE6FD]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#38BDF8]" />
              <span>{isAr ? "نسخة V1 التجريبية — بدون Backend فعلي بعد" : "V1 Demo Mode — Mocked client-side navigation"}</span>
            </div>
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#38BDF8]" />
              <span>{isAr ? "حالة بطاقة الطالب التجريبية: مفعّلة" : "Demo Training Card Status: Active"}</span>
            </div>
          </div>
        </div>

        {/* Form Panel */}
        <div className="md:col-span-7 bg-white border border-[#BAE6FD] rounded-lg p-6 space-y-5">
          <div>
            <h2 className="text-lg font-extrabold text-[#0B2545]">{isAr ? "تسجيل الدخول" : "Sign In"}</h2>
            <p className="text-xs text-[#475569] mt-0.5">
              {isAr ? "اختر دوراً سريعاً للعرض المباشر أو ادخل ببيانات الطالب." : "Use quick demo buttons or sign in with your Student ID."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="sid" className="text-xs font-bold text-[#0B2545] flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#0EA5E9]" />
                <span>{isAr ? "الرقم الجامعي (University Student ID)" : "University Student ID"}</span>
              </label>
              <input
                id="sid"
                type="text"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                placeholder="2024189"
                dir="ltr"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#BAE6FD] bg-[#EEF6FC]/40 text-sm text-[#0B2545] focus:border-[#0EA5E9] focus:bg-white outline-none transition"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="pwd" className="text-xs font-bold text-[#0B2545] flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-[#0EA5E9]" />
                <span>{isAr ? "كلمة المرور (Password)" : "Password"}</span>
              </label>
              <input
                id="pwd"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                dir="ltr"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#BAE6FD] bg-[#EEF6FC]/40 text-sm text-[#0B2545] focus:border-[#0EA5E9] focus:bg-white outline-none transition"
              />
            </div>

            {error && (
              <div className="p-2.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#DC2626] text-xs font-semibold">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-sm font-bold transition cursor-pointer"
            >
              {isAr ? "دخول إلى لوحة الطالب" : "Sign In to Student Portal"}
            </button>
          </form>

          {/* Quick Role Shortcuts */}
          <div className="pt-4 border-t border-[#BAE6FD] space-y-2.5">
            <div className="text-xs font-bold text-[#475569]">
              {isAr ? "دخول سريع للعرض (Demo Shortcuts):" : "Quick Demo Role Login:"}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => router.push("/student")}
                className="p-2.5 rounded-lg border border-[#BAE6FD] bg-[#EEF6FC] hover:border-[#0EA5E9] text-xs font-bold text-[#0B2545] flex items-center justify-center gap-1.5 cursor-pointer transition"
              >
                <User className="w-3.5 h-3.5 text-[#0EA5E9]" />
                <span>{isAr ? "طالب" : "Student"}</span>
              </button>
              <button
                type="button"
                onClick={() => router.push("/doctor")}
                className="p-2.5 rounded-lg border border-[#BAE6FD] bg-[#EEF6FC] hover:border-[#0EA5E9] text-xs font-bold text-[#0B2545] flex items-center justify-center gap-1.5 cursor-pointer transition"
              >
                <Stethoscope className="w-3.5 h-3.5 text-[#0EA5E9]" />
                <span>{isAr ? "دكتور" : "Doctor"}</span>
              </button>
              <button
                type="button"
                onClick={() => router.push("/admin")}
                className="p-2.5 rounded-lg border border-[#BAE6FD] bg-[#EEF6FC] hover:border-[#0EA5E9] text-xs font-bold text-[#0B2545] flex items-center justify-center gap-1.5 cursor-pointer transition"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#0EA5E9]" />
                <span>{isAr ? "أدمن" : "Admin"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
