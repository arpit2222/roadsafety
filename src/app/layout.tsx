import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rahagir (राहगीर) — Highway Emergency Care & Road Safety",
  description:
    "Rahagir gets every crash victim on India's highways to a hospital that can actually treat them, the first time. Road Safety Innovation Challenge & Hackathon 2027.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-stone-50 text-slate-900 selection:bg-amber-200 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}
