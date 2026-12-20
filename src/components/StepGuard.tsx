"use client";

import React from "react";
import Link from "next/link";
import { Lock, LogIn } from "lucide-react";
import { AuthRole, useApp } from "@/context/AppContext";

interface StepGuardProps {
  allowedRoles: Exclude<AuthRole, "guest">[];
  requireStep?: "examDone" | "studentVisited" | "deviceDone";
  children: React.ReactNode;
}

export function StepGuard({ allowedRoles, requireStep, children }: StepGuardProps) {
  const { authRole, progress, locale } = useApp();
  const isAr = locale === "ar";

  // 1. Not logged in
  if (authRole === "guest") {
    return (
      <div className="max-w-lg mx-auto my-12 bg-white border border-[#BAE6FD] rounded-xl p-8 text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-[#E0F2FE] text-[#0B2545] mx-auto flex items-center justify-center">
          <LogIn className="w-6 h-6 text-[#0EA5E9]" />
        </div>
        <h1 className="text-lg font-extrabold text-[#0B2545]">
          {isAr ? "يجب تسجيل الدخول أولاً" : "Please Sign In First"}
        </h1>
        <p className="text-xs text-[#475569]">
          {isAr
            ? "اختر دورك من صفحة تسجيل الدخول (طالب، دكتور، أو أدمن) لفتح المسارات المخصصة لك."
            : "Select your role on the login screen (Student, Doctor, or Admin) to unlock your portal."}
        </p>
        <Link
          href="/"
          className="inline-block px-5 py-2.5 rounded-lg bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs font-bold transition"
        >
          {isAr ? "الذهاب إلى تسجيل الدخول" : "Go to Sign In"}
        </Link>
      </div>
    );
  }

  // 2. Role mismatch
  if (!allowedRoles.includes(authRole)) {
    const homeHref = authRole === "doctor" ? "/doctor" : authRole === "admin" ? "/admin" : "/student/exam";
    return (
      <div className="max-w-lg mx-auto my-12 bg-white border border-[#BAE6FD] rounded-xl p-8 text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-[#FEF2F2] text-[#DC2626] mx-auto flex items-center justify-center">
          <Lock className="w-6 h-6" />
        </div>
        <h1 className="text-lg font-extrabold text-[#0B2545]">
          {isAr ? "هذه الصفحة غير متاحة لدورك الحالي" : "Access Restricted for Your Current Role"}
        </h1>
        <p className="text-xs text-[#475569]">
          {isAr
            ? "سجّل خروجاً وادخل بالحساب المناسب للوصول إلى هذه الصفحة."
            : "Sign out and log in with the matching role to access this page."}
        </p>
        <Link
          href={homeHref}
          className="inline-block px-5 py-2.5 rounded-lg bg-[#0B2545] text-white text-xs font-bold transition"
        >
          {isAr ? "العودة لصفحتك" : "Return to Your Portal"}
        </Link>
      </div>
    );
  }

  // 3. Strict sequential step check for students
  if (authRole === "student" && requireStep && !progress[requireStep]) {
    const nextHref = !progress.examDone
      ? "/student/exam"
      : !progress.studentVisited
        ? "/student"
        : "/device";
    const nextLabel = !progress.examDone
      ? isAr ? "إكمال الامتحان أولاً (الخطوة 2)" : "Complete Exam First (Step 2)"
      : !progress.studentVisited
        ? isAr ? "فتح لوحة الطالب أولاً (الخطوة 3)" : "Open Student Dashboard First (Step 3)"
        : isAr ? "إكمال جلسة الجهاز أولاً (الخطوة 4)" : "Complete Device Session First (Step 4)";

    return (
      <div className="max-w-lg mx-auto my-12 bg-white border-2 border-[#BAE6FD] rounded-xl p-8 text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-[#FFFBEB] text-[#D97706] mx-auto flex items-center justify-center">
          <Lock className="w-6 h-6" />
        </div>
        <h1 className="text-lg font-extrabold text-[#0B2545]">
          {isAr ? "هذه الخطوة مقفلة حالياً" : "This Step Is Currently Locked"}
        </h1>
        <p className="text-xs text-[#475569] leading-relaxed">
          {isAr
            ? "يجب إكمال الخطوات بالترتيب: تسجيل الدخول ← الامتحان ← لوحة الطالب ← الجهاز ← النتيجة النهائية."
            : "Steps must be completed in order: Login → Exam → Student Dashboard → Device → Final Result."}
        </p>
        <Link
          href={nextHref}
          className="inline-block px-5 py-2.5 rounded-lg bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs font-bold transition"
        >
          {nextLabel}
        </Link>
      </div>
    );
  }

  return <>{children}</>;
}
