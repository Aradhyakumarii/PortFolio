import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { profile } from "@/lib/data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description:
    "Aradhya Kumari is a software engineer building reliable AI systems and backend services, with experience at Microsoft and Amdocs.",
  keywords: [
    "Aradhya Kumari",
    "Software Engineer",
    "AI Engineer",
    "Generative AI",
    "LLM",
    "Backend Engineer",
    "Microsoft",
    "Amdocs",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description:
      "Building reliable AI systems and backend services. Microsoft & Amdocs alum.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
