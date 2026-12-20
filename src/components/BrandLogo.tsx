import React from "react";

export function BrandLogo({ dark = true, showText = true }: { dark?: boolean; showText?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border ${
          dark ? "bg-[#133563] border-[#38BDF8]/30 text-white" : "bg-[#0B2545] border-[#0B2545] text-white"
        }`}
      >
        <svg viewBox="0 0 36 36" className="w-6 h-6 fill-none" stroke="currentColor" strokeWidth="2.1">
          <path d="M11 10 C11 6, 17 6, 18 9 C19 6, 25 6, 25 10 C27 16, 24 23, 22 29 C20 29, 19 22, 18 22 C17 22, 16 29, 14 29 C12 23, 9 16, 11 10 Z" />
          <ellipse cx="18" cy="17" rx="13" ry="4.5" transform="rotate(-18 18 17)" stroke="#38BDF8" strokeWidth="1.9" />
        </svg>
      </div>
      {showText && (
        <div className="leading-tight" dir="ltr">
          <div className={`text-sm font-extrabold tracking-tight ${dark ? "text-white" : "text-[#0B2545]"}`}>
            Dental Skill <span className="text-[#38BDF8]">AI</span>
          </div>
          <div className={`text-[10px] font-medium ${dark ? "text-[#BAE6FD]/80" : "text-[#475569]"}`}>
            Train • Evaluate • Excel
          </div>
        </div>
      )}
    </div>
  );
}
