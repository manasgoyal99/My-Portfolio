import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manas Goyal · Aspiring AI & GenAI Developer",
  description:
    "Personal portfolio of Manas Goyal, an aspiring AI & Generative AI Developer from Punjab, India building intelligent applications, machine learning workflows, data analytics systems, and practical Python applications.",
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
    title: "Manas Goyal · Aspiring AI & GenAI Developer",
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
      <body className="min-h-full bg-[#EEF4FD] text-[#0C2146] dark:bg-[#0B1324] dark:text-[#F6F2E9] flex flex-col selection:bg-[#DFB963]/30">
        {children}
      </body>
    </html>
  );
}
