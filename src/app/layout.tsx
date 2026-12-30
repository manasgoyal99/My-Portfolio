import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manas Goyal · AI/ML, Python & GenAI Developer",
  description:
    "Developer portfolio of Manas Goyal (Haryana, India) — building practical Machine Learning, Deep Learning, Generative AI, and Python applications.",
  keywords: [
    "Manas Goyal",
    "AI/ML Developer",
    "Python Developer",
    "GenAI Developer",
    "Machine Learning",
    "Deep Learning",
    "LangChain",
    "RAG",
    "Portfolio",
  ],
  openGraph: {
    title: "Manas Goyal · AI/ML, Python & GenAI Developer",
    description:
      "Building practical Machine Learning, Deep Learning, and Python software.",
    url: "https://my-portfolio-psi-six-yhcrdavfyq.vercel.app/",
    siteName: "Manas Goyal Portfolio",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-[#06080F] text-[#F8FAFC] flex flex-col selection:bg-blue-500/25">
        {children}
      </body>
    </html>
  );
}
