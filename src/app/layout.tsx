import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Medi Care - Medical Blog",
  description: "Comprehensive medical blog featuring disease treatments, health tips, and expert medical advice. Stay informed with the latest medical insights.",
  keywords: ["Medi Care", "Medical Blog", "Health", "Disease Treatment", "Medical Advice", "Health Tips"],
  authors: [{ name: "Medi Care Team" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Medi Care - Medical Blog",
    description: "Comprehensive medical blog featuring disease treatments and health advice",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Medi Care - Medical Blog",
    description: "Comprehensive medical blog featuring disease treatments and health advice",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
