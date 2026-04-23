import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { ChatWidget } from "@/components/ChatWidget";

export const metadata: Metadata = {
  title: "StudyBridge — AI-Powered Study Abroad Platform",
  description: "From discovery to your dream university. Personalized AI guidance, admission predictions, ROI analysis, and smart education financing — all in one platform.",
  keywords: "study abroad, education loan, university recommendation, admission predictor, AI counselor, India",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <ChatWidget />
      </body>
    </html>
  );
}
