"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { AuthRole, useApp } from "@/context/AppContext";

function detectRoleFromId(raw: string): Exclude<AuthRole, "guest"> {
  const id = raw.trim().toUpperCase();
  if (id.startsWith("ADM")) return "admin";
  if (id.startsWith("DR")) return "doctor";
  return "student";
}

export default function RoleLoginPage() {
  const { locale, loginAs } = useApp();
  const isAr = locale === "ar";
  const router = useRouter();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanId = identifier.trim();
    if (!cleanId || !password.trim()) {
      setError(
        isAr
          ? "أدخل اسم المستخدم / الـ ID وكلمة المرور"
          : "Please enter your ID / username and password"
      );
      return;
    }

    setError("");
    setSubmitting(true);
    const role = detectRoleFromId(cleanId);

    window.setTimeout(() => {
      loginAs(role);
      if (role === "doctor") {
        router.push("/doctor");
      } else if (role === "admin") {
        router.push("/admin");
      } else {
        router.push("/student/exam");
      }
    }, 450);
  };

  const quickFill = (demoId: string) => {
    setIdentifier(demoId);
    setPassword("123456");
    setError("");
  };

  return (
    <AppShell>
      {/* Subtle animated ambient background auras */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-0">
        <div
          className="login-aura absolute -top-24 -start-24 w-96 h-96 rounded-full blur-3xl"
          style={{ background: "rgba(56, 189, 248, 0.28)" }}
        />
        <div
          className="login-aura absolute -bottom-28 -end-20 w-[26rem] h-[26rem] rounded-full blur-3xl"
          style={{ background: "rgba(11, 37, 69, 0.14)", animationDelay: "1.8s" }}
        />
      </div>

      {/* Centered ultra-clean login card */}
      <div className="relative z-10 w-full max-w-[400px] mx-auto">
        <div className="bg-white/90 backdrop-blur-xl border border-[#BAE6FD]/90 rounded-2xl p-7 sm:p-9 shadow-[0_20px_60px_rgba(11,37,69,0.10)] space-y-7 login-fade-up">
          {/* Animated Logo above title */}
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="login-float w-16 h-16 rounded-2xl bg-[#0B2545] border border-[#38BDF8]/40 shadow-[0_12px_28px_rgba(11,37,69,0.28)] flex items-center justify-center">
              <svg viewBox="0 0 64 64" className="w-11 h-11 fill-none">
                <path
                  d="M19 18 C19 11, 30 11, 32 16 C34 11, 45 11, 45 18 C48 28, 43 40, 40 50 C36 50, 34 38, 32 38 C30 38, 28 50, 24 50 C21 40, 16 28, 19 18 Z"
                  stroke="#FFFFFF"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                <ellipse
                  cx="32"
                  cy="30"
                  rx="23"
                  ry="8"
                  stroke="#38BDF8"
                  strokeWidth="2.8"
                  className="login-orbit"
                />
              </svg>
            </div>

            <div className="space-y-1 login-fade-up" style={{ animationDelay: "80ms" }}>
              <h1 className="text-2xl font-extrabold text-[#0B2545] tracking-tight">
                {isAr ? "تسجيل الدخول" : "Sign In"}
              </h1>
              <div className="text-xs font-bold text-[#0EA5E9]" dir="ltr">
                Dental Skill AI
              </div>
            </div>
          </div>

          {/* Minimal Form: ID + Password only */}
          <form onSubmit={handleLogin} className="space-y-4 login-fade-up" style={{ animationDelay: "150ms" }}>
            <div className="space-y-1.5">
              <label
                htmlFor="login-id"
                className="block text-xs font-bold text-[#0B2545]"
              >
                {isAr ? "اسم المستخدم / ID" : "Username / ID"}
              </label>
              <input
                id="login-id"
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={isAr ? "مثال: 2024189" : "e.g. 2024189"}
                autoComplete="username"
                dir="ltr"
                className="w-full px-4 py-3 rounded-xl border border-[#BAE6FD] bg-[#F8FBFE] text-sm text-[#0B2545] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#0EA5E9] focus:ring-4 focus:ring-[#38BDF8]/15 outline-none transition"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="login-password"
                className="block text-xs font-bold text-[#0B2545]"
              >
                {isAr ? "كلمة السر" : "Password"}
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  dir="ltr"
                  className="w-full px-4 py-3 pe-11 rounded-xl border border-[#BAE6FD] bg-[#F8FBFE] text-sm text-[#0B2545] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#0EA5E9] focus:ring-4 focus:ring-[#38BDF8]/15 outline-none transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? (isAr ? "إخفاء كلمة السر" : "Hide password") : (isAr ? "إظهار كلمة السر" : "Show password")}
                  className="absolute inset-y-0 end-3 flex items-center text-[#64748B] hover:text-[#0EA5E9] transition cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="text-[11px] font-bold text-[#DC2626] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3 py-2 text-center">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-xl bg-[#0B2545] hover:bg-[#0EA5E9] disabled:opacity-75 text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-[0_10px_24px_rgba(11,37,69,0.2)] hover:shadow-[0_10px_24px_rgba(14,165,233,0.3)] active:scale-[0.99] transition-all duration-200 cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{isAr ? "جاري الدخول..." : "Signing in..."}</span>
                </>
              ) : (
                <span>{isAr ? "تسجيل الدخول" : "Sign In"}</span>
              )}
            </button>
          </form>

          {/* Ultra-subtle demo IDs autofill strip */}
          <div className="pt-4 border-t border-[#E0F2FE] flex items-center justify-center gap-2 text-[11px] text-[#64748B] login-fade-up" style={{ animationDelay: "220ms" }}>
            <button
              type="button"
              onClick={() => quickFill("2024189")}
              className="hover:text-[#0EA5E9] font-semibold transition cursor-pointer"
            >
              {isAr ? "طالب" : "Student"}
            </button>
            <span className="text-[#BAE6FD]">•</span>
            <button
              type="button"
              onClick={() => quickFill("DR-1042")}
              className="hover:text-[#0EA5E9] font-semibold transition cursor-pointer"
            >
              {isAr ? "دكتور" : "Doctor"}
            </button>
            <span className="text-[#BAE6FD]">•</span>
            <button
              type="button"
              onClick={() => quickFill("ADM-01")}
              className="hover:text-[#0EA5E9] font-semibold transition cursor-pointer"
            >
              {isAr ? "أدمن" : "Admin"}
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
