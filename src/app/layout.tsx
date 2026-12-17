import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manas Goyal — Aspiring AI & GenAI Developer",
  description:
    "Personal portfolio of Manas Goyal, an aspiring AI & Generative AI Developer from Punjab, India building intelligent applications, machine learning workflows, data analytics dashboards, and Python solutions.",
  keywords: [
    "Manas Goyal",
    "AI Developer",
    "Generative AI",
    "Machine Learning",
    "Python Developer",
    "LangChain",
    "RAG",
    "Portfolio",
  ],
  openGraph: {
    title: "Manas Goyal — Aspiring AI & GenAI Developer",
    description:
      "I Build Intelligent Applications That Turn Ideas Into Reality.",
    url: "https://my-portfolio-psi-six-yhcrdavfyq.vercel.app/",
    siteName: "Manas Goyal Portfolio",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased dark" suppressHydrationWarning>
      <body className="min-h-full bg-slate-50 text-slate-900 dark:bg-[#06080d] dark:text-slate-50 flex flex-col selection:bg-sky-400/25">
        {children}
      </body>
    </html>
  );
}
