import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "مطعم نار وزيتون | Nar & Zaitoun",
  description: "مطعم نار وزيتون — أشهى المأكولات الشرقية والمشويات الطازجة.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.className} flex min-h-screen flex-col`}>
        <Navbar />
        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12">
          {children}
        </main>
        <footer className="border-t border-stone-200 py-6 text-center text-sm text-stone-500">
          © 2026 مطعم نار وزيتون — جميع الحقوق محفوظة
        </footer>
      </body>
    </html>
  );
}
