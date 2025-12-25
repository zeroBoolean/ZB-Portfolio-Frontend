import { ThemeProvider } from "@/components/providers/ThemeProvider";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/public/Header";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ZB Portfolio - Full Stack Developer",
  description:
    "Professional portfolio showcasing web development projects, blogs, and services",
  keywords: [
    "portfolio",
    "web developer",
    "full stack",
    "react",
    "nextjs",
    "nodejs",
  ],
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: "ZB Portfolio",
    description: "Professional portfolio showcasing web development projects",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={` ${inter.className} bg-white text-slate-900 dark:bg-[#070A12] dark:text-white `}
      >
        {" "}
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
