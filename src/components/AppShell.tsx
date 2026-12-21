"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertTriangle,
  Award,
  BookOpenCheck,
  CheckCircle2,
  ClipboardList,
  Globe,
  History,
  LayoutDashboard,
  Lock,
  LogOut,
  MonitorSmartphone,
  QrCode,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { BrandLogo } from "./BrandLogo";

interface RailItem {
  href: string;
  label: string;
  mobileLabel?: string;
  icon: React.ReactNode;
  locked?: boolean;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, toggleLocale, t, authRole, logout, progress } = useApp();
  const isAr = locale === "ar";

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  // Minimal chrome on Login screen when guest
  if (authRole === "guest" && (pathname === "/" || pathname === "/login")) {
    return (
      <div className="min-h-screen flex flex-col bg-[#EEF6FC] text-[#0B2545]">
        <header className="sticky top-0 z-20 bg-[#0B2545] text-white border-b border-[#1E3A5F]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
            <BrandLogo dark />
            <button
              type="button"
              onClick={toggleLocale}
              className="px-3 py-1.5 rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1.5 shrink-0 transition cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>{t.switchLang}</span>
            </button>
          </div>
        </header>
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 flex items-center">
          <div className="w-full">{children}</div>
        </main>
      </div>
    );
  }

  const studentRail: RailItem[] = [
    { href: "/student/exam", label: isAr ? "2. الامتحان" : "2. Exam", mobileLabel: isAr ? "الامتحان" : "Exam", icon: <BookOpenCheck className="w-5 h-5" /> },
    {
      href: "/student",
      label: isAr ? "3. لوحة الطالب" : "3. Dashboard",
      mobileLabel: isAr ? "الطالب" : "Student",
      icon: <LayoutDashboard className="w-5 h-5" />,
      locked: !progress.examDone,
    },
    {
      href: "/device",
      label: isAr ? "4. الجهاز" : "4. Device",
      mobileLabel: isAr ? "الجهاز" : "Device",
      icon: <MonitorSmartphone className="w-5 h-5" />,
      locked: !progress.studentVisited,
    },
    {
      href: "/student/result",
      label: isAr ? "5. النتيجة" : "5. Result",
      mobileLabel: isAr ? "النتيجة" : "Result",
      icon: <Award className="w-5 h-5" />,
      locked: !progress.deviceDone,
    },
    {
      href: "/student/wrong-answers",
      label: t.nav.wrongAnswers,
      icon: <AlertTriangle className="w-5 h-5" />,
      locked: !progress.examDone,
    },
    {
      href: "/student/history",
      label: t.nav.history,
      icon: <History className="w-5 h-5" />,
      locked: !progress.examDone,
    },
    {
      href: "/student/profile",
      label: t.nav.profile,
      icon: <QrCode className="w-5 h-5" />,
      locked: !progress.examDone,
    },
  ];

  const doctorRail: RailItem[] = [
    { href: "/doctor", label: t.nav.doctorDash, icon: <Stethoscope className="w-5 h-5" /> },
    { href: "/doctor/questions", label: t.nav.questionBank, icon: <BookOpenCheck className="w-5 h-5" /> },
  ];

  const adminRail: RailItem[] = [
    { href: "/admin", label: t.nav.adminDash, icon: <ShieldCheck className="w-5 h-5" /> },
    { href: "/admin/audit-logs", label: t.nav.auditLogs, icon: <ClipboardList className="w-5 h-5" /> },
    { href: "/doctor", label: t.nav.doctorDash, icon: <Stethoscope className="w-5 h-5" /> },
    { href: "/doctor/questions", label: t.nav.questionBank, icon: <BookOpenCheck className="w-5 h-5" /> },
  ];

  const railItems = authRole === "doctor" ? doctorRail : authRole === "admin" ? adminRail : studentRail;
  const initials = authRole === "doctor" ? "DR" : authRole === "admin" ? "AD" : "ST";
  const roleLabel =
    authRole === "doctor"
      ? isAr ? "حساب الدكتور" : "Doctor Portal"
      : authRole === "admin"
        ? isAr ? "حساب الأدمن" : "Admin Portal"
        : isAr ? "حساب الطالب" : "Student Portal";

  const studentSteps = [
    { num: 1, label: isAr ? "تسجيل الدخول" : "Login", done: true, href: "/", unlocked: true },
    { num: 2, label: isAr ? "الامتحان" : "Exam", done: progress.examDone, href: "/student/exam", unlocked: true },
    { num: 3, label: isAr ? "لوحة الطالب" : "Student", done: progress.studentVisited, href: "/student", unlocked: progress.examDone },
    { num: 4, label: isAr ? "الجهاز" : "Device", done: progress.deviceDone, href: "/device", unlocked: progress.studentVisited },
    { num: 5, label: isAr ? "النتيجة" : "Result", done: progress.deviceDone, href: "/student/result", unlocked: progress.deviceDone },
  ];

  return (
    <div className="min-h-screen flex bg-[#EEF6FC] text-[#0B2545]">
      {/* Desktop Slim Icon Rail (64px) */}
      <aside className="hidden md:flex w-16 shrink-0 bg-[#0B2545] text-white flex-col items-center py-4 justify-between border-e border-[#1E3A5F] sticky top-0 h-screen z-30">
        <div className="flex flex-col items-center gap-4">
          <Link href={authRole === "doctor" ? "/doctor" : authRole === "admin" ? "/admin" : "/student/exam"} title={t.brand}>
            <BrandLogo dark showText={false} />
          </Link>
          <div className="w-8 h-px bg-[#1E3A5F]" />
          <nav className="flex flex-col items-center gap-2" aria-label="Sidebar Navigation">
            {railItems.map((item) => {
              const active = pathname === item.href;
              if (item.locked) {
                return (
                  <div
                    key={item.href}
                    title={`${item.label} (${isAr ? "مقفل" : "Locked"})`}
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-[#BAE6FD]/30 cursor-not-allowed relative"
                  >
                    {item.icon}
                    <Lock className="w-3 h-3 absolute bottom-1 end-1 text-[#FBBF24]" />
                  </div>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={item.label}
                  aria-label={item.label}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition ${
                    active ? "bg-[#0EA5E9] text-white shadow-sm" : "text-[#BAE6FD]/80 hover:bg-[#133563] hover:text-white"
                  }`}
                >
                  {item.icon}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={handleLogout}
            title={t.nav.logout}
            aria-label={t.nav.logout}
            className="w-10 h-10 rounded-lg flex items-center justify-center text-[#BAE6FD]/80 hover:bg-[#DC2626] hover:text-white transition cursor-pointer"
          >
            <LogOut className="w-5 h-5" />
          </button>
          <div className="w-9 h-9 rounded-full bg-[#38BDF8] text-[#0B2545] flex items-center justify-center text-xs font-extrabold">
            {initials}
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <div className="flex-1 min-w-0 flex flex-col pb-20 md:pb-6">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 bg-[#FFFFFF]/95 backdrop-blur border-b border-[#BAE6FD]">
          <div className="px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="md:hidden">
                <BrandLogo dark={false} showText={false} />
              </div>
              <div className="leading-tight">
                <div className="text-sm font-extrabold text-[#0B2545]" dir="ltr">
                  Dental Skill <span className="text-[#0EA5E9]">AI</span>
                </div>
                <div className="text-[11px] font-bold text-[#0369A1]">{roleLabel}</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleLocale}
                className="px-3 py-1.5 rounded-lg border border-[#BAE6FD] bg-white hover:bg-[#E0F2FE] text-[#0B2545] text-xs font-bold flex items-center gap-1.5 shrink-0 transition cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-[#0EA5E9]" />
                <span>{t.switchLang}</span>
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-lg bg-[#0B2545] hover:bg-[#DC2626] text-white text-xs font-bold flex items-center gap-1.5 shrink-0 transition cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.nav.logout}</span>
              </button>
            </div>
          </div>

          {/* Sequential Stepper Bar for Student Only */}
          {authRole === "student" && (
            <div className="px-4 sm:px-6 py-2.5 bg-[#F4F9FD] border-t border-[#E0F2FE] overflow-x-auto">
              <div className="flex items-center gap-2 min-w-max max-w-4xl mx-auto">
                {studentSteps.map((step, idx) => {
                  const isCurrent = pathname === step.href;
                  return (
                    <React.Fragment key={step.num}>
                      {step.unlocked && step.num > 1 ? (
                        <Link
                          href={step.href}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition ${
                            isCurrent
                              ? "bg-[#0EA5E9] text-white"
                              : step.done
                                ? "bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]"
                                : "bg-white text-[#0B2545] border border-[#BAE6FD] hover:border-[#0EA5E9]"
                          }`}
                        >
                          {step.done && !isCurrent ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : (
                            <span className="tabular-nums">{step.num}.</span>
                          )}
                          <span>{step.label}</span>
                        </Link>
                      ) : (
                        <div
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                            step.num === 1
                              ? "bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]"
                              : "bg-[#E2E8F0]/70 text-[#64748B] cursor-not-allowed"
                          }`}
                        >
                          {step.num === 1 ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : (
                            <Lock className="w-3 h-3" />
                          )}
                          <span>
                            {step.num}. {step.label}
                          </span>
                        </div>
                      )}
                      {idx < studentSteps.length - 1 && (
                        <div className={`w-6 h-0.5 rounded ${step.done ? "bg-[#059669]" : "bg-[#BAE6FD]"}`} />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          )}
        </header>

        {/* Page Body */}
        <main className="flex-1 px-4 sm:px-6 py-5 max-w-[1440px] w-full mx-auto">{children}</main>
      </div>

      {/* Mobile Bottom Dock */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 bg-[#0B2545] border-t border-[#1E3A5F] px-2 py-2 flex items-center justify-around z-30"
      >
        {railItems.slice(0, 4).map((item) => {
          const active = pathname === item.href;
          if (item.locked) {
            return (
              <div
                key={item.href}
                className="flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-lg text-[10px] font-bold text-[#BAE6FD]/35"
              >
                <Lock className="w-4 h-4" />
                <span className="truncate max-w-[68px]">{item.mobileLabel ?? item.label}</span>
              </div>
            );
          }
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-lg text-[10px] font-bold transition ${
                active ? "bg-[#0EA5E9] text-white" : "text-[#BAE6FD]/80"
              }`}
            >
              {item.icon}
              <span className="truncate max-w-[68px]">{item.mobileLabel ?? item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
