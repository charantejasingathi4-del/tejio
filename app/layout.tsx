import type { Metadata } from "next";
import "./globals.css";
import "./workspace.css";

export const metadata: Metadata = {
  title: "TEJIO AI — Learn smarter. Build skills. Become future-ready.",
  description: "Your personal AI-powered learning and career companion. Learn, practice, create and grow with TEJIO AI.",
  applicationName: "TEJIO AI",
  keywords: ["AI learning", "AI tutor", "career development", "online learning", "Telugu learning"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
