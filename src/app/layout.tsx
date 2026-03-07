import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sankalp Jain — Software Developer & AI Engineer",
  description: "Portfolio of Sankalp Jain, a software developer specializing in scalable backend systems, AI/ML engineering, and full-stack applications. Based in New Delhi, India.",
  keywords: ["Sankalp Jain", "Software Developer", "AI Engineer", "Delhi Technological University", "Portfolio", "LeetCode Knight", "Next.js", "PyTorch"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
