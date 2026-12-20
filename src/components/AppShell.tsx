"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  AlertTriangle,
  BookOpenCheck,
  ClipboardList,
  Globe,
  History,
  Home,
  LayoutDashboard,
  Layers,
  LogIn,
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
  icon: React.ReactNode;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { locale, toggleLocale, t } = useApp();

  const isDevice = pathname.startsWith("/device");
  const isDoctor = pathname.startsWith("/doctor");
  const isAdmin = pathname.startsWith("/admin");

  const railItems: RailItem[] = isDoctor
    ? [
        { href: "/doctor", label: t.nav.doctorDash, icon: <Stethoscope className="w-5 h-5" /> },
        { href: "/doctor/questions", label: t.nav.questionBank, icon: <BookOpenCheck className="w-5 h-5" /> },
        { href: "/device", label: t.nav.device, icon: <MonitorSmartphone className="w-5 h-5" /> },
        { href: "/", label: t.nav.home, icon: <Home className="w-5 h-5" /> },
      ]
    : isAdmin
      ? [
          { href: "/admin", label: t.nav.adminDash, icon: <ShieldCheck className="w-5 h-5" /> },
          { href: "/admin/audit-logs", label: t.nav.auditLogs, icon: <ClipboardList className="w-5 h-5" /> },
          { href: "/doctor", label: t.nav.doctorDash, icon: <Stethoscope className="w-5 h-5" /> },
          { href: "/", label: t.nav.home, icon: <Home className="w-5 h-5" /> },
        ]
      : [
          { href: "/student", label: t.nav.studentDash, icon: <LayoutDashboard className="w-5 h-5" /> },
          { href: "/student/stages", label: t.nav.stages, icon: <Layers className="w-5 h-5" /> },
          { href: "/student/exam", label: t.nav.exam, icon: <BookOpenCheck className="w-5 h-5" /> },
          { href: "/device", label: t.nav.device, icon: <MonitorSmartphone className="w-5 h-5" /> },
          { href: "/student/wrong-answers", label: t.nav.wrongAnswers, icon: <AlertTriangle className="w-5 h-5" /> },
          { href: "/student/history", label: t.nav.history, icon: <History className="w-5 h-5" /> },
          { href: "/student/profile", label: t.nav.profile, icon: <QrCode className="w-5 h-5" /> },
        ];

  const roleLinks = [
    { href: "/", label: t.roles.landing, active: pathname === "/" },
    { href: "/login", label: t.roles.login, active: pathname === "/login" },
    { href: "/student", label: t.roles.student, active: pathname.startsWith("/student") },
    { href: "/device", label: t.roles.device, active: isDevice },
    { href: "/doctor", label: t.roles.doctor, active: isDoctor },
    { href: "/admin", label: t.roles.admin, active: isAdmin },
  ];

  const initials = isDoctor ? "KM" : isAdmin ? "AD" : "SA";

  return (
    <div className="min-h-screen flex bg-[#EEF6FC] text-[#0B2545]">
      {/* Desktop Slim Icon Rail (64px) — UX Layout 02 */}
      <aside className="hidden md:flex w-16 shrink-0 bg-[#0B2545] text-white flex-col items-center py-4 justify-between border-e border-[#1E3A5F] sticky top-0 h-screen z-30">
        <div className="flex flex-col items-center gap-4">
          <Link href="/" title={t.brand} className="focus-visible:outline-[#38BDF8]">
            <BrandLogo dark showText={false} />
          </Link>
          <div className="w-8 h-px bg-[#1E3A5F]" />
          <nav className="flex flex-col items-center gap-2" aria-label="Sidebar Navigation">
            {railItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={item.label}
                  aria-label={item.label}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition ${
                    active
                      ? "bg-[#0EA5E9] text-white shadow-sm"
                      : "text-[#BAE6FD]/75 hover:bg-[#133563] hover:text-white"
                  }`}
                >
                  {item.icon}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col items-center gap-3">
          <Link
            href="/login"
            title={t.roles.login}
            className="w-10 h-10 rounded-lg flex items-center justify-center text-[#BAE6FD]/75 hover:bg-[#133563] hover:text-white transition"
          >
            <LogIn className="w-5 h-5" />
          </Link>
          <div
            className="w-9 h-9 rounded-full bg-[#38BDF8] text-[#0B2545] flex items-center justify-center text-xs font-extrabold"
            title={initials}
          >
            {initials}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col pb-20 md:pb-6">
        {/* Minimal Top Bar with Demo Role Switcher & AR/EN Toggle */}
        <header className="sticky top-0 z-20 bg-[#FFFFFF]/95 backdrop-blur border-b border-[#BAE6FD]">
          <div className="px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="md:hidden">
                <Link href="/">
                  <BrandLogo dark={false} showText={false} />
                </Link>
              </div>
              <div className="hidden sm:block leading-tight">
                <div className="text-sm font-extrabold text-[#0B2545]" dir="ltr">
                  Dental Skill <span className="text-[#0EA5E9]">AI</span>
                </div>
                <div className="text-[11px] text-[#475569] flex items-center gap-1">
                  <Activity className="w-3 h-3 text-[#0EA5E9]" />
                  <span>{locale === "ar" ? "وضع العرض التفاعلي (V1 Demo)" : "Interactive V1 Demo"}</span>
                </div>
              </div>
            </div>

            {/* Demo Role Switcher */}
            <nav
              aria-label="Demo Role Switcher"
              className="flex items-center gap-1 bg-[#EEF6FC] border border-[#BAE6FD] p-1 rounded-lg overflow-x-auto max-w-full"
            >
              {roleLinks.map((rl) => (
                <Link
                  key={rl.href}
                  href={rl.href}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-bold whitespace-nowrap transition ${
                    rl.active
                      ? rl.href === "/device"
                        ? "bg-[#0A192F] text-[#22D3EE]"
                        : "bg-[#0EA5E9] text-white"
                      : "text-[#0B2545]/75 hover:text-[#0B2545] hover:bg-white/70"
                  }`}
                >
                  {rl.label}
                </Link>
              ))}
            </nav>

            {/* AR / EN Toggle */}
            <button
              type="button"
              onClick={toggleLocale}
              className="px-3 py-1.5 rounded-lg border border-[#BAE6FD] bg-white hover:bg-[#E0F2FE] text-[#0B2545] text-xs font-bold flex items-center gap-1.5 shrink-0 transition cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#0EA5E9]" />
              <span>{t.switchLang}</span>
            </button>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 px-4 sm:px-6 py-5 max-w-[1440px] w-full mx-auto">{children}</main>
      </div>

      {/* Mobile Bottom Dock (375px+) */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 bg-[#0B2545] border-t border-[#1E3A5F] px-2 py-2 flex items-center justify-around z-30"
      >
        {railItems.slice(0, 5).map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-lg text-[10px] font-bold transition ${
                active ? "bg-[#0EA5E9] text-white" : "text-[#BAE6FD]/80"
              }`}
            >
              {item.icon}
              <span className="truncate max-w-[58px]">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
