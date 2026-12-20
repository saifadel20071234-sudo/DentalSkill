"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Locale, UI_TEXT } from "@/lib/i18n";
import {
  AuditLogItem,
  ExamControlItem,
  INITIAL_AUDIT_LOGS,
  INITIAL_EXAMS,
  INITIAL_STUDENTS,
  MCQ_QUESTIONS,
  McqQuestion,
  StudentRecord,
} from "@/data/mockData";

export type AuthRole = "guest" | "student" | "doctor" | "admin";

export interface StudentProgress {
  examDone: boolean;
  studentVisited: boolean;
  deviceDone: boolean;
}

interface AppContextValue {
  locale: Locale;
  toggleLocale: () => void;
  t: (typeof UI_TEXT)["ar"] | (typeof UI_TEXT)["en"];
  authRole: AuthRole;
  loginAs: (role: Exclude<AuthRole, "guest">) => void;
  logout: () => void;
  progress: StudentProgress;
  completeExam: (score: number) => void;
  markStudentVisited: () => void;
  completeDevice: (score: number) => void;
  deviceScore: number | null;
  resetStudentJourney: () => void;
  students: StudentRecord[];
  approveStudent: (id: string, note?: string) => void;
  requestReevalStudent: (id: string, note: string) => void;
  questions: McqQuestion[];
  addQuestion: (q: McqQuestion) => void;
  exams: ExamControlItem[];
  updateExamStatus: (id: string, status: ExamControlItem["status"]) => void;
  grantExtraAttempt: (id: string) => void;
  auditLogs: AuditLogItem[];
  lastExamScore: number | null;
  setLastExamScore: (score: number | null) => void;
}

const DEFAULT_PROGRESS: StudentProgress = {
  examDone: false,
  studentVisited: false,
  deviceDone: false,
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("ar");
  const [authRole, setAuthRole] = useState<AuthRole>("guest");
  const [progress, setProgress] = useState<StudentProgress>(DEFAULT_PROGRESS);
  const [students, setStudents] = useState<StudentRecord[]>(INITIAL_STUDENTS);
  const [questions, setQuestions] = useState<McqQuestion[]>(MCQ_QUESTIONS);
  const [exams, setExams] = useState<ExamControlItem[]>(INITIAL_EXAMS);
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>(INITIAL_AUDIT_LOGS);
  const [lastExamScore, setLastExamScore] = useState<number | null>(null);
  const [deviceScore, setDeviceScore] = useState<number | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Restore session state cleanly on client
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("dentalskill_demo_state");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.locale === "ar" || parsed.locale === "en") setLocale(parsed.locale);
        if (["guest", "student", "doctor", "admin"].includes(parsed.authRole)) setAuthRole(parsed.authRole);
        if (parsed.progress) setProgress(parsed.progress);
        if (typeof parsed.lastExamScore === "number") setLastExamScore(parsed.lastExamScore);
        if (typeof parsed.deviceScore === "number") setDeviceScore(parsed.deviceScore);
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      sessionStorage.setItem(
        "dentalskill_demo_state",
        JSON.stringify({ locale, authRole, progress, lastExamScore, deviceScore })
      );
    } catch {
      // ignore storage errors
    }
  }, [hydrated, locale, authRole, progress, lastExamScore, deviceScore]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  const toggleLocale = () => setLocale((prev) => (prev === "ar" ? "en" : "ar"));

  const addLog = (actor: string, role: AuditLogItem["role"], action: string, target: string, detail: string) => {
    const now = new Date();
    const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    setAuditLogs((prev) => [
      { id: `LOG-${902 + prev.length}`, timestamp: stamp, actor, role, action, target, detail },
      ...prev,
    ]);
  };

  const loginAs = (role: Exclude<AuthRole, "guest">) => {
    setAuthRole(role);
    if (role === "student") {
      setProgress(DEFAULT_PROGRESS);
      setLastExamScore(null);
      setDeviceScore(null);
    }
  };

  const logout = () => {
    setAuthRole("guest");
    setProgress(DEFAULT_PROGRESS);
    setLastExamScore(null);
    setDeviceScore(null);
    try {
      sessionStorage.removeItem("dentalskill_demo_state");
    } catch {
      // ignore
    }
  };

  const completeExam = (score: number) => {
    setLastExamScore(score);
    setProgress((prev) => ({ ...prev, examDone: true }));
  };

  const markStudentVisited = () => {
    setProgress((prev) => (prev.studentVisited ? prev : { ...prev, studentVisited: true }));
  };

  const completeDevice = (score: number) => {
    setDeviceScore(score);
    setProgress((prev) => ({ ...prev, deviceDone: true }));
  };

  const resetStudentJourney = () => {
    setProgress(DEFAULT_PROGRESS);
    setLastExamScore(null);
    setDeviceScore(null);
  };

  const approveStudent = (id: string, note?: string) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, status: "approved", doctorNote: note?.trim() || s.doctorNote || "Approved after review." }
          : s
      )
    );
    addLog("Dr. Kareem Mansour", "Doctor", "APPROVE_CARVING", `Student #${id}`, note || "Approved carving evaluation.");
  };

  const requestReevalStudent = (id: string, note: string) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: "reeval", doctorNote: note } : s))
    );
    addLog("Dr. Kareem Mansour", "Doctor", "REQUEST_REEVAL", `Student #${id}`, note);
  };

  const addQuestion = (q: McqQuestion) => {
    setQuestions((prev) => [q, ...prev]);
    addLog("Dr. Kareem Mansour", "Doctor", "ADD_QUESTION", q.id, `Added question in topic ${q.topic}.`);
  };

  const updateExamStatus = (id: string, status: ExamControlItem["status"]) => {
    setExams((prev) => prev.map((ex) => (ex.id === id ? { ...ex, status } : ex)));
    addLog("System Admin", "Admin", `EXAM_${status.toUpperCase()}`, id, `Changed exam status to ${status}.`);
  };

  const grantExtraAttempt = (id: string) => {
    setExams((prev) =>
      prev.map((ex) => (ex.id === id ? { ...ex, extraAttemptsGranted: ex.extraAttemptsGranted + 1 } : ex))
    );
    addLog("System Admin", "Admin", "GRANT_EXTRA_ATTEMPT", id, "Granted +1 extra attempt.");
  };

  return (
    <AppContext.Provider
      value={{
        locale,
        toggleLocale,
        t: UI_TEXT[locale],
        authRole,
        loginAs,
        logout,
        progress,
        completeExam,
        markStudentVisited,
        completeDevice,
        deviceScore,
        resetStudentJourney,
        students,
        approveStudent,
        requestReevalStudent,
        questions,
        addQuestion,
        exams,
        updateExamStatus,
        grantExtraAttempt,
        auditLogs,
        lastExamScore,
        setLastExamScore,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
