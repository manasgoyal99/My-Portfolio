import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manas Goyal — Aspiring AI & GenAI Developer",
  description:
    "Personal portfolio of Manas Goyal, an aspiring AI & Generative AI Developer based in Punjab, India building intelligent applications, machine learning solutions, and data analytics tools.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full bg-[#09090b] text-zinc-100 flex flex-col selection:bg-white/20 selection:text-white">
        {children}
      </body>
    </html>
  );
}
