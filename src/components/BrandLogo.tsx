import React from "react";

export function BrandLogo({ dark = true, showText = true }: { dark?: boolean; showText?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className={`w-10 h-10 rounded-full overflow-hidden shrink-0 border-2 shadow-sm bg-white ${
          dark ? "border-[#38BDF8]/60" : "border-[#0EA5E9]/40"
        }`}
      >
        <img
          src="/dentalskill-logo.jpg"
          alt="Dental Skill AI Logo"
          className="w-full h-full object-cover"
        />
      </div>
      {showText && (
        <div className="leading-tight" dir="ltr">
          <div className={`text-sm font-extrabold tracking-tight ${dark ? "text-white" : "text-[#0B2545]"}`}>
            Dental Skill <span className="text-[#38BDF8]">AI</span>
          </div>
          <div className={`text-[10px] font-medium ${dark ? "text-[#BAE6FD]/80" : "text-[#475569]"}`}>
            Train • Evaluate • Improve
          </div>
        </div>
      )}
    </div>
  );
}
