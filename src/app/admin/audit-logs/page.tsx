"use client";

import React from "react";
import { ClipboardList } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { StepGuard } from "@/components/StepGuard";
import { useApp } from "@/context/AppContext";

export default function AuditLogsPage() {
  const { locale, auditLogs } = useApp();
  const isAr = locale === "ar";

  return (
    <AppShell>
      <StepGuard allowedRoles={["admin"]}>
      <div className="space-y-4">
        <div>
          <h1 className="text-xl font-extrabold text-[#0B2545] flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-[#0EA5E9]" />
            <span>{isAr ? "سجل التدقيق والرقابة (Audit Logs)" : "Immutable Audit Logs"}</span>
          </h1>
          <p className="text-xs text-[#475569] mt-0.5">
            {isAr
              ? "يُسجّل هنا كل إجراء إداري أو اعتماد درجة مع اسم المنفذ والوقت والتفاصيل."
              : "Every administrative action and grade approval is logged with actor, timestamp, and detail."}
          </p>
        </div>

        <div className="bg-white border border-[#BAE6FD] rounded-lg overflow-x-auto">
          <table className="w-full text-xs text-start min-w-[680px]">
            <thead className="bg-[#0B2545] text-white">
              <tr>
                <th className="py-3 px-4 text-start">ID</th>
                <th className="py-3 px-4 text-start">Timestamp</th>
                <th className="py-3 px-4 text-start">Actor / Role</th>
                <th className="py-3 px-4 text-start">Action</th>
                <th className="py-3 px-4 text-start">Target</th>
                <th className="py-3 px-4 text-start">Detail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E0F2FE]">
              {auditLogs.map((log) => (
                <tr key={log.id} className="hover:bg-[#EEF6FC]/50">
                  <td className="py-3 px-4 font-mono font-bold text-[#0EA5E9]">{log.id}</td>
                  <td className="py-3 px-4 font-mono text-[#475569]" dir="ltr">{log.timestamp}</td>
                  <td className="py-3 px-4 font-bold text-[#0B2545]">
                    {log.actor} <span className="text-[10px] font-semibold text-[#0369A1] bg-[#E0F2FE] px-1.5 py-0.5 rounded ms-1">{log.role}</span>
                  </td>
                  <td className="py-3 px-4 font-mono font-bold text-[#0B2545]">{log.action}</td>
                  <td className="py-3 px-4 text-[#475569]">{log.target}</td>
                  <td className="py-3 px-4 text-[#475569]">{log.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      </StepGuard>
    </AppShell>
  );
}
