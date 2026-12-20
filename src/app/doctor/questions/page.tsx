"use client";

import React, { useState } from "react";
import { BookOpenCheck, Plus } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { StepGuard } from "@/components/StepGuard";
import { useApp } from "@/context/AppContext";
import { McqQuestion } from "@/data/mockData";

export default function QuestionBankPage() {
  const { locale, questions, addQuestion } = useApp();
  const isAr = locale === "ar";
  const [showForm, setShowForm] = useState(false);
  const [topic, setTopic] = useState("Maxillary First Molar");
  const [difficulty, setDifficulty] = useState<McqQuestion["difficulty"]>("Medium");
  const [qText, setQText] = useState("");
  const [source, setSource] = useState("Wheeler's Dental Anatomy");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qText.trim()) return;
    addQuestion({
      id: `Q-${101 + questions.length}`,
      topic,
      difficulty,
      questionAr: qText,
      questionEn: qText,
      options: ["Option A", "Option B (Correct)", "Option C", "Option D"],
      correctIndex: 1,
      explanationAr: "تمت إضافة السؤال كمسودة تجريبية ضمن بنك الأسئلة.",
      explanationEn: "Added as a demo question in the question bank.",
      source,
    });
    setQText("");
    setShowForm(false);
  };

  return (
    <AppShell>
      <StepGuard allowedRoles={["doctor", "admin"]}>
      <div className="max-w-5xl mx-auto space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-extrabold text-[#0B2545] flex items-center gap-2">
              <BookOpenCheck className="w-5 h-5 text-[#0EA5E9]" />
              <span>{isAr ? "بنك الأسئلة العلمي (Question Bank)" : "Academic Question Bank"}</span>
            </h1>
            <p className="text-xs text-[#475569] mt-0.5">
              {isAr
                ? "الأسئلة مفصولة عن الامتحانات، وكل سؤال مرتبط بالموضوع ومستوى الصعوبة والمصدر العلمي."
                : "Questions are decoupled from exams, tagged with topic, difficulty, and reference source."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="px-4 py-2 rounded-lg bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition"
          >
            <Plus className="w-4 h-4" />
            <span>{isAr ? "إضافة سؤال جديد" : "Add Question"}</span>
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleAdd} className="bg-white border-2 border-[#0EA5E9] rounded-lg p-5 space-y-3 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Topic"
                className="px-3 py-2 rounded-lg border border-[#BAE6FD] outline-none"
              />
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as McqQuestion["difficulty"])}
                className="px-3 py-2 rounded-lg border border-[#BAE6FD] outline-none bg-white"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
              <input
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder="Source"
                className="px-3 py-2 rounded-lg border border-[#BAE6FD] outline-none"
              />
            </div>
            <textarea
              rows={2}
              value={qText}
              onChange={(e) => setQText(e.target.value)}
              placeholder={isAr ? "اكتب نص السؤال..." : "Enter question text..."}
              className="w-full px-3 py-2 rounded-lg border border-[#BAE6FD] outline-none"
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setShowForm(false)} className="px-3.5 py-1.5 rounded-lg border border-[#BAE6FD] font-bold cursor-pointer">
                {isAr ? "إلغاء" : "Cancel"}
              </button>
              <button type="submit" className="px-4 py-1.5 rounded-lg bg-[#0B2545] text-white font-bold cursor-pointer">
                {isAr ? "حفظ في البنك" : "Save Question"}
              </button>
            </div>
          </form>
        )}

        <div className="space-y-3">
          {questions.map((q) => (
            <div key={q.id} className="bg-white border border-[#BAE6FD] rounded-lg p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-[#0EA5E9]">{q.id}</span>
                  <span className="px-2 py-0.5 rounded bg-[#E0F2FE] text-[#0369A1] font-bold">{q.topic}</span>
                  <span className="px-2 py-0.5 rounded bg-[#EEF6FC] border border-[#BAE6FD] font-bold text-[#0B2545]">
                    {q.difficulty}
                  </span>
                </div>
                <span className="text-[#64748B]" dir="ltr">{q.source}</span>
              </div>
              <div className="text-sm font-bold text-[#0B2545]">
                {isAr ? q.questionAr : q.questionEn}
              </div>
            </div>
          ))}
        </div>
      </div>
      </StepGuard>
    </AppShell>
  );
}
