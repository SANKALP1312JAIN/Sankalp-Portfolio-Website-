import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const siteUrl = "https://sankalp-jain-portfolio.vercel.app";
const description =
  "Portfolio of Sankalp Jain, a software engineer and Amazon SDE intern building scalable backend systems, full-stack products, and applied AI solutions.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Sankalp Jain — Software Engineer & AI Developer",
  description,
  authors: [{ name: "Sankalp Jain", url: siteUrl }],
  creator: "Sankalp Jain",
  keywords: [
    "Sankalp Jain",
    "Software Engineer",
    "Amazon SDE Intern",
    "Backend Developer",
    "Full-Stack Developer",
    "AI Engineer",
    "Spring Boot",
    "Next.js",
    "PyTorch",
    "Delhi Technological University",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Sankalp Jain — Software Engineer & AI Developer",
    description,
    siteName: "Sankalp Jain Portfolio",
  },
  twitter: {
    card: "summary",
    title: "Sankalp Jain — Software Engineer & AI Developer",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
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
