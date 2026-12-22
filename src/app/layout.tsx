import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manas Goyal · AI/ML Developer | Python Developer | Aspiring GenAI Engineer",
  description:
    "Cinematic AI/ML & Generative AI developer portfolio of Manas Goyal (Punjab, India) featuring Machine Learning, Deep Learning, Generative AI, Python applications, and GitHub showcase.",
  keywords: [
    "Manas Goyal",
    "AI/ML Developer",
    "Python Developer",
    "Aspiring GenAI Engineer",
    "Machine Learning",
    "Deep Learning",
    "LangChain",
    "RAG",
    "Portfolio",
  ],
  openGraph: {
    title: "Manas Goyal · AI/ML Developer | Python Developer | Aspiring GenAI Engineer",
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Playfair+Display:ital,wght@0,600;0,700;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-[#EEF4FD] text-[#0C2146] dark:bg-[#060913] dark:text-[#F4F7FF] flex flex-col selection:bg-cyan-400/25">
        {children}
      </body>
    </html>
  );
}
