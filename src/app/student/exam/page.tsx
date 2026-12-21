"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { StepGuard } from "@/components/StepGuard";
import { AnimatedHeading, CountUpNumber, MotionCard, StaggerGrid } from "@/components/MotionPrimitives";
import { useApp } from "@/context/AppContext";

export default function McqExamPage() {
  const { questions, completeExam, progress, lastExamScore } = useApp();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(300);

  const isAlreadyDone = submitted || progress.examDone;

  useEffect(() => {
    if (isAlreadyDone) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [isAlreadyDone]);

  const currentQ = questions[currentIdx];
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  const selectOption = (optIdx: number) => {
    if (isAlreadyDone) return;
    setAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }));
  };

  const handleFinish = () => {
    if (isAlreadyDone) return;
    let correct = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) correct += 1;
    });
    const pct = Math.round((correct / questions.length) * 100);
    completeExam(pct);
    setSubmitted(true);
  };

  const correctCount = questions.reduce(
    (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
    0
  );
  const scorePct = submitted
    ? Math.round((correctCount / questions.length) * 100)
    : (lastExamScore ?? 0);
  const passed = scorePct >= 60;

  return (
    <AppShell>
      <StepGuard allowedRoles={["student"]}>
        <div dir="ltr" className="max-w-4xl mx-auto space-y-4 text-left">
          {/* Top Exam Status Bar */}
          <div className="bg-white border border-[#BAE6FD] rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <AnimatedHeading
                text="Dental Diagnosis Exam"
                className="text-base sm:text-lg font-extrabold text-[#0B2545]"
              />
              <div className="text-xs text-[#475569] mt-0.5 tabular-nums">
                {questions.length} Questions • Question {currentIdx + 1} of {questions.length}
              </div>
            </div>

            <div className="px-3.5 py-1.5 rounded-lg bg-[#0B2545] text-[#38BDF8] text-xs font-extrabold tabular-nums inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>{mins}:{secs}</span>
            </div>
          </div>

          {/* Result Summary View */}
          {isAlreadyDone ? (
            <div className="space-y-4">
              <MotionCard hoverLift={false} className="bg-white border border-[#BAE6FD] rounded-xl p-6 text-center space-y-3 shadow-xs">
                <div
                  className={`w-28 h-28 rounded-full border-4 mx-auto flex flex-col items-center justify-center ${
                    passed ? "border-[#059669] bg-[#ECFDF5]" : "border-[#DC2626] bg-[#FEF2F2]"
                  }`}
                >
                  <span className={`text-3xl font-extrabold tabular-nums ${passed ? "text-[#065F46]" : "text-[#991B1B]"}`}>
                    <CountUpNumber value={scorePct} suffix="%" />
                  </span>
                  {submitted && (
                    <span className={`text-[10px] font-bold ${passed ? "text-[#059669]" : "text-[#DC2626]"}`}>
                      {correctCount}/{questions.length}
                    </span>
                  )}
                </div>

                <div className="flex justify-center">
                  <span
                    className={`px-3.5 py-1 rounded-full text-xs font-extrabold ${
                      passed
                        ? "bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]"
                        : "bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA]"
                    }`}
                  >
                    {passed ? "Passed ✓" : "Failed ✗"}
                  </span>
                </div>

                <h2 className="text-lg font-extrabold text-[#0B2545]">
                  {passed ? "You Passed the Exam" : "You Did Not Pass the Exam"}
                </h2>
                <p className="text-xs text-[#475569]">
                  {submitted
                    ? `You answered ${correctCount} out of ${questions.length} questions correctly.`
                    : "Your exam has already been submitted."}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowReview((prev) => !prev)}
                    className="px-5 py-2.5 rounded-lg border border-[#BAE6FD] bg-white hover:bg-[#E0F2FE] text-[#0B2545] text-xs font-extrabold transition cursor-pointer"
                  >
                    {showReview ? "Hide Exam" : "View Exam"}
                  </button>
                  <Link
                    href="/device"
                    className="px-6 py-2.5 rounded-lg bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs font-extrabold transition shadow-sm"
                  >
                    Continue to Practical Exam →
                  </Link>
                </div>
              </MotionCard>

              {/* Toggleable Answers Review */}
              {showReview && (
                <StaggerGrid className="space-y-3">
                  {questions.map((q, idx) => {
                    const picked = answers[q.id];
                    const ok = submitted ? picked === q.correctIndex : null;
                    return (
                      <MotionCard key={q.id} hoverLift={false} className="bg-white border border-[#BAE6FD] rounded-xl p-4 space-y-2 text-xs">
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-bold text-[#0B2545]">
                            {idx + 1}. {q.questionEn}
                          </span>
                          {ok === true && <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />}
                          {ok === false && <XCircle className="w-4 h-4 text-[#DC2626] shrink-0" />}
                        </div>
                        <div className="text-[#475569]">
                          <strong className="text-[#059669]">Correct Answer:</strong>{" "}
                          {q.options[q.correctIndex]}
                        </div>
                        <div className="p-2.5 rounded-lg bg-[#EEF6FC] text-[#0B2545]">
                          {q.explanationEn}
                          <span className="block text-[10px] text-[#475569] mt-1">Source: {q.source}</span>
                        </div>
                      </MotionCard>
                    );
                  })}
                </StaggerGrid>
              )}
            </div>
          ) : (
            /* Active Question Card */
            <div className="bg-white border border-[#BAE6FD] rounded-xl p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-md bg-[#E0F2FE] text-[#0369A1] text-[11px] font-bold">
                  {currentQ.topic}
                </span>
                <span className="text-[11px] font-bold text-[#64748B] tabular-nums">
                  {currentIdx + 1} / {questions.length}
                </span>
              </div>

              <h2 className="text-base sm:text-lg font-extrabold text-[#0B2545] leading-relaxed">
                {currentQ.questionEn}
              </h2>

              <div className="space-y-2.5">
                {currentQ.options.map((opt, idx) => {
                  const selected = answers[currentQ.id] === idx;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => selectOption(idx)}
                      className={`w-full text-left p-3.5 rounded-xl border text-sm transition flex items-center justify-between gap-2 cursor-pointer ${
                        selected
                          ? "border-[#0EA5E9] bg-[#E0F2FE] text-[#0B2545] font-bold"
                          : "border-[#BAE6FD] bg-white hover:bg-[#EEF6FC]/60 text-[#0F172A]"
                      }`}
                    >
                      <span>{opt}</span>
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
                  Previous
                </button>

                {currentIdx < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                    className="px-5 py-2 rounded-lg bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs font-bold cursor-pointer transition"
                  >
                    Next
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleFinish}
                    className="px-5 py-2 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold cursor-pointer transition"
                  >
                    Submit Exam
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
