import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dental Skill AI — Train • Evaluate • Excel",
  description:
    "Smart dental anatomy training & computer vision assessment platform with Doctor-in-the-Loop oversight.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={inter.variable}>
      <body className="font-sans antialiased bg-[#EEF6FC] text-[#0B2545]">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
