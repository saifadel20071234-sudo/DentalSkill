"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  KeyRound,
  Lock,
  ShieldCheck,
  Stethoscope,
  User,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { BrandLogo } from "@/components/BrandLogo";
import { AuthRole, useApp } from "@/context/AppContext";

export default function RoleLoginPage() {
  const { locale, loginAs } = useApp();
  const isAr = locale === "ar";
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<Exclude<AuthRole, "guest">>("student");
  const [identifier, setIdentifier] = useState("2024189");
  const [password, setPassword] = useState("••••••••");

  const roles: {
    id: Exclude<AuthRole, "guest">;
    title: string;
    subtitle: string;
    defaultId: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: "student",
      title: isAr ? "طالب (Student)" : "Student",
      subtitle: isAr ? "الدخول ← الامتحان ← لوحة الطالب ← الجهاز ← النتيجة" : "Login → Exam → Student → Device → Result",
      defaultId: "2024189",
      icon: <User className="w-5 h-5" />,
    },
    {
      id: "doctor",
      title: isAr ? "دكتور (Doctor)" : "Doctor / Instructor",
      subtitle: isAr ? "مراجعة النحت، اعتماد الدرجات، وبنك الأسئلة" : "Carving review, approvals & question bank",
      defaultId: "DR-1042",
      icon: <Stethoscope className="w-5 h-5" />,
    },
    {
      id: "admin",
      title: isAr ? "أدمن (Admin)" : "Admin",
      subtitle: isAr ? "إدارة الامتحانات، الصلاحيات، وسجلات التدقيق" : "Exam control, access rules & audit logs",
      defaultId: "ADM-01",
      icon: <ShieldCheck className="w-5 h-5" />,
    },
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginAs(selectedRole);
    if (selectedRole === "student") {
      router.push("/student/exam");
    } else if (selectedRole === "doctor") {
      router.push("/doctor");
    } else {
      router.push("/admin");
    }
  };

  return (
    <AppShell>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Brand Panel */}
        <div className="order-2 lg:order-1 lg:col-span-5 rounded-xl bg-[#0B2545] text-white p-6 sm:p-8 flex flex-col justify-between border border-[#1E3A5F]">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#133563] border border-[#38BDF8]/40 text-[#38BDF8] text-xs font-bold">
              <GraduationCap className="w-4 h-4" />
              <span>{isAr ? "كلية طب الأسنان" : "Faculty of Dentistry"}</span>
            </div>
            <BrandLogo dark />
            <h1 className="text-2xl font-extrabold leading-snug">
              {isAr ? "سجّل دخولك لبدء المسار المخصص لك" : "Sign in to access your role-based portal"}
            </h1>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
              {isAr
                ? "تم تفعيل نظام الخطوات المتسلسل للطالب: لا يمكن فتح لوحة الطالب أو الجهاز أو النتيجة قبل إتمام الخطوة السابقة."
                : "Strict step-gating is active for students: Student Dashboard, Device, and Result unlock only after completing each prior step."}
            </p>
          </div>

          <div className="mt-8 pt-5 border-t border-[#1E3A5F] space-y-2.5 text-xs text-[#BAE6FD]">
            <div className="font-bold text-white">{isAr ? "مسار الطالب الإلزامي (5 خطوات):" : "Student Sequential Flow (5 Steps):"}</div>
            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              {[
                isAr ? "1. الدخول" : "1. Login",
                isAr ? "2. الامتحان" : "2. Exam",
                isAr ? "3. الطالب" : "3. Student",
                isAr ? "4. الجهاز" : "4. Device",
                isAr ? "5. النتيجة" : "5. Result",
              ].map((lbl) => (
                <span key={lbl} className="px-2 py-0.5 rounded bg-[#133563] border border-[#1E3A5F]">
                  {lbl}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Role Selector & Form */}
        <div className="order-1 lg:order-2 lg:col-span-7 bg-white border border-[#BAE6FD] rounded-xl p-5 sm:p-8 space-y-6">
          <div>
            <h2 className="text-xl font-extrabold text-[#0B2545]">
              {isAr ? "اختر نوع الحساب وسجّل الدخول" : "Choose Your Role & Sign In"}
            </h2>
            <p className="text-xs text-[#475569] mt-1">
              {isAr
                ? "لو اخترت طالب هتبدأ خطوات الطالب بالترتيب. لو اخترت دكتور أو أدمن هتفتح لوحاتهم مباشرة."
                : "Student starts the sequential 5-step flow. Doctor and Admin open their dedicated portals directly."}
            </p>
          </div>

          {/* 3 Role Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {roles.map((r) => {
              const active = selectedRole === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setSelectedRole(r.id);
                    setIdentifier(r.defaultId);
                  }}
                  className={`text-start p-4 rounded-lg border-2 transition space-y-2 cursor-pointer ${
                    active
                      ? "border-[#0EA5E9] bg-[#E0F2FE]/60 text-[#0B2545]"
                      : "border-[#BAE6FD] bg-white hover:border-[#38BDF8] text-[#0B2545]"
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                      active ? "bg-[#0EA5E9] text-white" : "bg-[#EEF6FC] text-[#0B2545]"
                    }`}
                  >
                    {r.icon}
                  </div>
                  <div className="text-sm font-extrabold">{r.title}</div>
                  <div className="text-[11px] text-[#475569] leading-snug">{r.subtitle}</div>
                </button>
              );
            })}
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#0B2545] flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#0EA5E9]" />
                  <span>{isAr ? "رقم الحساب / الجامعي" : "Account / University ID"}</span>
                </label>
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  dir="ltr"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#BAE6FD] bg-[#EEF6FC]/40 text-sm text-[#0B2545] focus:border-[#0EA5E9] focus:bg-white outline-none transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#0B2545] flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-[#0EA5E9]" />
                  <span>{isAr ? "كلمة المرور" : "Password"}</span>
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  dir="ltr"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#BAE6FD] bg-[#EEF6FC]/40 text-sm text-[#0B2545] focus:border-[#0EA5E9] focus:bg-white outline-none transition"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <span>
                {selectedRole === "student"
                  ? isAr ? "دخول الطالب والانتقال إلى الامتحان (الخطوة 2)" : "Sign In as Student → Go to Exam (Step 2)"
                  : selectedRole === "doctor"
                    ? isAr ? "دخول إلى لوحة الدكتور" : "Enter Doctor Portal"
                    : isAr ? "دخول إلى لوحة الأدمن" : "Enter Admin Portal"}
              </span>
              <ArrowIcon className="w-4 h-4" />
            </button>
          </form>

          <div className="flex items-center gap-2 text-[11px] text-[#475569] pt-2 border-t border-[#E0F2FE]">
            <Lock className="w-3.5 h-3.5 text-[#0EA5E9]" />
            <span>
              {isAr
                ? "نسخة V1 تفاعلية للعرض (لا تحتاج كلمة مرور حقيقية الآن — يتم ربطها بقاعدة البيانات في V2)."
                : "Interactive V1 Demo (no real password required yet — real backend auth arrives in V2)."}
            </span>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
