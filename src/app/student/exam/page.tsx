"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, RotateCcw, Save, XCircle } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { StepGuard } from "@/components/StepGuard";
import { useApp } from "@/context/AppContext";

export default function McqExamPage() {
  const { locale, questions, completeExam } = useApp();
  const isAr = locale === "ar";
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(300);

  useEffect(() => {
    if (submitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [submitted]);

  const currentQ = questions[currentIdx];
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  const selectOption = (optIdx: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }));
  };

  const handleFinish = () => {
    let correct = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) correct += 1;
    });
    const pct = Math.round((correct / questions.length) * 100);
    completeExam(pct);
    setSubmitted(true);
  };

  const resetExam = () => {
    setAnswers({});
    setCurrentIdx(0);
    setSubmitted(false);
    setSecondsLeft(300);
  };

  const correctCount = questions.reduce(
    (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
    0
  );
  const scorePct = Math.round((correctCount / questions.length) * 100);

  return (
    <AppShell>
      <StepGuard allowedRoles={["student"]}>
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Top Exam Status Bar */}
        <div className="bg-white border border-[#BAE6FD] rounded-lg p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-base sm:text-lg font-extrabold text-[#0B2545]">
              {isAr ? "اختبار تشريح الأسنان — Stage 1 MCQ" : "Dental Anatomy Quiz — Stage 1 MCQ"}
            </h1>
            <div className="text-[11px] text-[#475569] flex items-center gap-2 mt-0.5">
              <span className="inline-flex items-center gap-1 text-[#059669] font-bold">
                <Save className="w-3 h-3" />
                {isAr ? "تم الحفظ التلقائي (Demo)" : "Auto-saved (Demo)"}
              </span>
              <span>•</span>
              <span className="tabular-nums">
                {isAr ? `السؤال ${currentIdx + 1} من ${questions.length}` : `Question ${currentIdx + 1} of ${questions.length}`}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-lg bg-[#0B2545] text-[#38BDF8] text-xs font-extrabold tabular-nums inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>{mins}:{secs}</span>
            </div>
          </div>
        </div>

        {/* Result Summary View */}
        {submitted ? (
          <div className="space-y-4">
            <div className="bg-white border border-[#BAE6FD] rounded-lg p-6 text-center space-y-3">
              <div className="w-24 h-24 rounded-full border-4 border-[#0EA5E9] mx-auto flex flex-col items-center justify-center bg-[#EEF6FC]">
                <span className="text-2xl font-extrabold text-[#0B2545] tabular-nums">{scorePct}%</span>
                <span className="text-[10px] font-bold text-[#0369A1]">
                  {correctCount}/{questions.length}
                </span>
              </div>
              <h2 className="text-lg font-extrabold text-[#0B2545]">
                {scorePct >= 60
                  ? isAr ? "ممتاز! اجتزت الاختبار بنجاح" : "Great job! You passed the quiz"
                  : isAr ? "تحتاج مراجعة إضافية قبل إعادة المحاولة" : "Review the explanations before retrying"}
              </h2>
              <p className="text-xs text-[#475569]">
                {isAr
                  ? "في النسخة الإنتاجية (V2) يتم التصحيح على الخادم فقط دون إرسال مفاتيح الإجابة للمتصفح."
                  : "In V2 production, grading runs strictly on the server without sending answer keys to the client."}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={resetExam}
                  className="px-4 py-2 rounded-lg bg-[#0EA5E9] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{isAr ? "إعادة المحاولة" : "Retake Quiz"}</span>
                </button>
                <Link href="/student" className="px-5 py-2.5 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-extrabold">
                  {isAr ? "المتابعة إلى لوحة الطالب (الخطوة 3) ←" : "Continue to Student Dashboard (Step 3) →"}
                </Link>
              </div>
            </div>

            {/* Explanations */}
            <div className="space-y-3">
              {questions.map((q, idx) => {
                const picked = answers[q.id];
                const ok = picked === q.correctIndex;
                return (
                  <div key={q.id} className="bg-white border border-[#BAE6FD] rounded-lg p-4 space-y-2 text-xs">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-bold text-[#0B2545]">
                        {idx + 1}. {isAr ? q.questionAr : q.questionEn}
                      </span>
                      {ok ? (
                        <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-[#DC2626] shrink-0" />
                      )}
                    </div>
                    <div className="text-[#475569]">
                      <strong className="text-[#059669]">{isAr ? "الإجابة الصحيحة:" : "Correct:"}</strong>{" "}
                      <span dir="ltr">{q.options[q.correctIndex]}</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#EEF6FC] text-[#0B2545]">
                      {isAr ? q.explanationAr : q.explanationEn}
                      <span className="block text-[10px] text-[#475569] mt-1" dir="ltr">Source: {q.source}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Active Question Card */
          <div className="bg-white border border-[#BAE6FD] rounded-lg p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded bg-[#E0F2FE] text-[#0369A1] text-[11px] font-bold">
                {currentQ.topic}
              </span>
              <span className="text-[11px] font-bold text-[#475569]">
                Difficulty: <strong className="text-[#0B2545]">{currentQ.difficulty}</strong>
              </span>
            </div>

            <h2 className="text-base sm:text-lg font-extrabold text-[#0B2545] leading-relaxed">
              {isAr ? currentQ.questionAr : currentQ.questionEn}
            </h2>

            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => {
                const selected = answers[currentQ.id] === idx;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => selectOption(idx)}
                    className={`w-full text-start p-3.5 rounded-lg border text-sm transition flex items-center justify-between gap-2 cursor-pointer ${
                      selected
                        ? "border-[#0EA5E9] bg-[#E0F2FE] text-[#0B2545] font-bold"
                        : "border-[#BAE6FD] bg-white hover:bg-[#EEF6FC]/60 text-[#0F172A]"
                    }`}
                  >
                    <span dir="ltr">{opt}</span>
                    <span
                      className={`w-5 h-5 rounded-full border-2 shrink-0 ${
                        selected ? "border-[#0EA5E9] bg-[#0EA5E9]" : "border-[#BAE6FD]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Question Pills */}
            <div className="flex flex-wrap items-center gap-1.5 pt-2">
              {questions.map((q, idx) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`w-8 h-8 rounded-lg text-xs font-bold tabular-nums transition cursor-pointer ${
                    idx === currentIdx
                      ? "bg-[#0B2545] text-[#38BDF8]"
                      : answers[q.id] !== undefined
                        ? "bg-[#E0F2FE] text-[#0369A1] border border-[#38BDF8]"
                        : "bg-[#EEF6FC] text-[#475569] border border-[#BAE6FD]"
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

            {/* Footer Controls */}
            <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#E0F2FE]">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="px-4 py-2 rounded-lg border border-[#BAE6FD] text-xs font-bold text-[#0B2545] disabled:opacity-40 cursor-pointer"
              >
                {isAr ? "السابق" : "Previous"}
              </button>

              {currentIdx < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className="px-5 py-2 rounded-lg bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs font-bold cursor-pointer transition"
                >
                  {isAr ? "التالي" : "Next"}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinish}
                  className="px-5 py-2 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold cursor-pointer transition"
                >
                  {isAr ? "تسليم الاختبار وعرض النتيجة" : "Submit & View Results"}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
      </StepGuard>
    </AppShell>
  );
}
