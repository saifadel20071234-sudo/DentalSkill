import type { Metadata } from "next";
import { Alexandria, Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-alexandria",
  display: "swap",
});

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
    <html lang="ar" dir="rtl" className={`${alexandria.variable} ${inter.variable}`}>
      <body className="font-sans antialiased bg-[#EEF6FC] text-[#0B2545]">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
