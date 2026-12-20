"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BellRing,
  BookOpenCheck,
  Camera,
  CheckCircle2,
  Cpu,
  GraduationCap,
  Layers,
  ScanLine,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useApp } from "@/context/AppContext";

export default function LandingPage() {
  const { locale } = useApp();
  const isAr = locale === "ar";
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const features = [
    {
      icon: <Cpu className="w-5 h-5 text-[#0EA5E9]" />,
      title: isAr ? "تحليل الأداء بالذكاء الاصطناعي" : "AI Performance Analysis",
      desc: isAr
        ? "مقارنة نحت الطالب بنموذج تشريحي مرجعي ورصد الفروق بدقة."
        : "Compares student carvings against a 3D anatomical reference model.",
    },
    {
      icon: <Camera className="w-5 h-5 text-[#0EA5E9]" />,
      title: isAr ? "كاميرا ذكية وماسح ثلاثي الأبعاد" : "Smart Camera & 3D Scanner",
      desc: isAr
        ? "متابعة حركة اليد ومعايير Shape وCusp وSurface وOcclusion."
        : "Tracks hand control and evaluates Shape, Cusp, Surface, and Occlusion.",
    },
    {
      icon: <BellRing className="w-5 h-5 text-[#0EA5E9]" />,
      title: isAr ? "تنبيه فوري للأخطاء" : "Instant Error Alerts",
      desc: isAr
        ? "تنبيه لحظي يشرح موضع الخطأ التشريحي وسببه وطريقة تصحيحه."
        : "Real-time warnings explaining the anatomical cause and how to fix it.",
    },
    {
      icon: <Layers className="w-5 h-5 text-[#0EA5E9]" />,
      title: isAr ? "مراحل متدرجة وشرط 2.5" : "Strict Stage-Gating & 2.5 Rule",
      desc: isAr
        ? "لا تفتح المرحلة التالية إلا بالاجتياز بمعدل تراكمي لا يقل عن 2.5."
        : "Unlocks progression strictly upon passing with cumulative rate ≥ 2.5.",
    },
    {
      icon: <BarChart3 className="w-5 h-5 text-[#0EA5E9]" />,
      title: isAr ? "درجات وتقارير وGPA موزون" : "Grades, Reports & Weighted GPA",
      desc: isAr
        ? "توثيق رقمي مستمر لكل محاولة ومعدل فصلي وتراكمي دقيق."
        : "Complete digital audit trail of every attempt and credit-weighted GPA.",
    },
    {
      icon: <Stethoscope className="w-5 h-5 text-[#0EA5E9]" />,
      title: isAr ? "إشراف أكاديمي كامل" : "Doctor-in-the-Loop",
      desc: isAr
        ? "الذكاء الاصطناعي مساعد استرشادي والقرار النهائي للدرجة بيد الدكتور."
        : "AI serves as an advisory assistant; faculty hold final grading authority.",
    },
  ];

  const steps = [
    { num: "01", title: isAr ? "تسجيل الطالب" : "Register Account", sub: isAr ? "الرقم الجامعي / البطاقة" : "University ID / Card" },
    { num: "02", title: isAr ? "الاختبار والتدريب" : "Start Training", sub: isAr ? "MCQ ثم جهاز النحت" : "MCQ & Carving Lab" },
    { num: "03", title: isAr ? "تحليل وتنبيه فوري" : "Instant Feedback", sub: isAr ? "رؤية حاسوبية و3D" : "CV & 3D Reference" },
    { num: "04", title: isAr ? "اعتماد وتقدم" : "Track Progress", sub: isAr ? "مراجعة الدكتور والـ GPA" : "Doctor Sign-Off" },
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Hero Banner */}
        <section className="rounded-lg bg-[#0B2545] text-white border border-[#1E3A5F] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#133563] border border-[#38BDF8]/40 text-[#38BDF8] text-xs font-bold">
              <GraduationCap className="w-4 h-4" />
              <span>{isAr ? "منصة وتدريب عملي — كلية طب الأسنان" : "Smart Dental Anatomy Training Ecosystem"}</span>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight" dir="ltr">
                Dental Skill <span className="text-[#38BDF8]">AI</span>
              </h1>
              <p className="text-sm font-bold tracking-widest text-[#BAE6FD] uppercase" dir="ltr">
                Train • Evaluate • Excel
              </p>
            </div>

            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
              {isAr
                ? "منظومة متكاملة تجمع بين الاختبارات النظرية (MCQ)، نظام المراحل المتدرج، تحليل نحت الأسنان بالرؤية الحاسوبية، وإشراف عضو هيئة التدريس — مع شرط المعدل التراكمي 2.5 للتأهل للامتحان النهائي."
                : "A unified ecosystem combining MCQ assessments, strict stage-gating, computer vision tooth carving evaluation, and Doctor-in-the-Loop oversight — enforcing a 2.5 minimum cumulative training rate."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/student"
                className="px-5 py-2.5 rounded-lg bg-[#0EA5E9] hover:bg-[#38BDF8] hover:text-[#0B2545] text-white text-sm font-bold inline-flex items-center gap-2 transition"
              >
                <span>{isAr ? "دخول بوابة الطالب" : "Open Student Portal"}</span>
                <ArrowIcon className="w-4 h-4" />
              </Link>
              <Link
                href="/device"
                className="px-5 py-2.5 rounded-lg bg-[#133563] hover:bg-[#1E3A5F] border border-[#38BDF8]/40 text-[#38BDF8] text-sm font-bold inline-flex items-center gap-2 transition"
              >
                <ScanLine className="w-4 h-4" />
                <span>{isAr ? "محاكي الجهاز (4 شاشات)" : "Launch Device Sim (4 Screens)"}</span>
              </Link>
              <Link
                href="/login"
                className="px-4 py-2.5 rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-semibold transition"
              >
                {isAr ? "تسجيل الدخول" : "Sign In"}
              </Link>
            </div>
          </div>

          {/* Right Preview Mini Device Frame */}
          <div className="lg:col-span-5">
            <div className="rounded-xl bg-[#0A192F] border border-[#1E3A5F] p-5 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#22D3EE]" dir="ltr">Device Live Preview</span>
                <span className="px-2 py-0.5 rounded bg-[#059669]/20 text-[#34D399] font-bold">3D Ready</span>
              </div>
              <div className="flex items-center justify-around py-3">
                <svg viewBox="0 0 80 80" className="w-24 h-24 stroke-[#38BDF8] fill-none" strokeWidth="2.2">
                  <path d="M22 20 C22 10, 38 10, 40 18 C42 10, 58 10, 58 20 C62 34, 56 48, 52 66 C48 66, 44 48, 40 48 C36 48, 32 66, 28 66 C24 48, 18 34, 22 20 Z" />
                  <path d="M26 24 Q40 31 54 24" stroke="#22D3EE" strokeDasharray="3 2" />
                </svg>
                <div className="w-28 h-28 rounded-full border-4 border-[#22D3EE] flex flex-col items-center justify-center bg-[#07111F]">
                  <span className="text-3xl font-extrabold tabular-nums">95%</span>
                  <span className="text-[11px] font-bold text-[#38BDF8]">Accuracy</span>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2 text-center text-[11px]">
                {[
                  ["Shape", "90%"],
                  ["Cusp", "84%"],
                  ["Surface", "95%"],
                  ["Occlusion", "91%"],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-lg bg-[#112240] border border-[#1E3A5F] py-2">
                    <div className="text-[#BAE6FD]/70">{k}</div>
                    <div className="font-extrabold text-white tabular-nums mt-0.5">{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#0B2545]">
              {isAr ? "كيف تعمل المنظومة؟ (How It Works)" : "How It Works"}
            </h2>
            <span className="text-xs font-bold text-[#0369A1] bg-[#E0F2FE] px-2.5 py-1 rounded-md">
              {isAr ? "رحلة متكاملة من 4 خطوات" : "4-Step Student Journey"}
            </span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {steps.map((s) => (
              <div key={s.num} className="bg-white border border-[#BAE6FD] rounded-lg p-4 space-y-1.5">
                <div className="text-xs font-extrabold text-[#0EA5E9] tabular-nums">{s.num}</div>
                <div className="text-sm font-bold text-[#0B2545]">{s.title}</div>
                <div className="text-xs text-[#475569]">{s.sub}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Key Features */}
        <section className="space-y-3">
          <h2 className="text-lg font-extrabold text-[#0B2545]">
            {isAr ? "المميزات الرئيسية (Key Features)" : "Key Features"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f) => (
              <div key={f.title} className="bg-white border border-[#BAE6FD] rounded-lg p-5 space-y-2 hover:border-[#0EA5E9] transition">
                <div className="w-10 h-10 rounded-lg bg-[#E0F2FE] flex items-center justify-center">{f.icon}</div>
                <h3 className="text-sm font-extrabold text-[#0B2545]">{f.title}</h3>
                <p className="text-xs text-[#475569] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Portals Bar */}
        <section className="bg-white border border-[#BAE6FD] rounded-lg p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-sm font-extrabold text-[#0B2545] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#059669]" />
              <span>{isAr ? "جاهز للاستعراض المباشر لجميع الأدوار" : "Ready for Live Multi-Role Walkthrough"}</span>
            </div>
            <p className="text-xs text-[#475569]">
              {isAr
                ? "تنقل مباشرة بين بوابة الطالب، اختبار الـ MCQ، محاكي الجهاز، لوحة الدكتور، ولوحة الأدمن."
                : "Jump directly between Student, MCQ Exam, Device Simulator, Doctor, and Admin views."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/student/exam" className="px-3.5 py-2 rounded-lg bg-[#E0F2FE] text-[#0369A1] text-xs font-bold inline-flex items-center gap-1.5">
              <BookOpenCheck className="w-3.5 h-3.5" />
              {isAr ? "اختبار MCQ" : "MCQ Exam"}
            </Link>
            <Link href="/doctor" className="px-3.5 py-2 rounded-lg bg-[#E0F2FE] text-[#0369A1] text-xs font-bold inline-flex items-center gap-1.5">
              <Stethoscope className="w-3.5 h-3.5" />
              {isAr ? "بوابة الدكتور" : "Doctor Portal"}
            </Link>
            <Link href="/admin" className="px-3.5 py-2 rounded-lg bg-[#0B2545] text-white text-xs font-bold inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#38BDF8]" />
              {isAr ? "لوحة الأدمن" : "Admin Portal"}
            </Link>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
