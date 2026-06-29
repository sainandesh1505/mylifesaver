import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Life Saver | AI-Powered Proactive Productivity Companion",
  description:
    "Intelligently prioritize tasks, schedule focus timeblocks, and complete commitments before deadlines are missed. The ultimate AI productivity assistant.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} h-full antialiased dark`}
      style={{ colorScheme: "dark" }}
    >
      <body className="min-h-full flex flex-col bg-[#030307] text-[#f8fafc] selection:bg-indigo-500/30 selection:text-white">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
