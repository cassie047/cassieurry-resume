import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { profile } from "@/content/profile";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: profile.name,
  description: `${profile.name} is a computer science student at the ${profile.school} looking for a ${profile.lookingFor}.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <div className="page-background" />
        <Header />
        <main className="page-column flex-1 py-10 sm:py-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
