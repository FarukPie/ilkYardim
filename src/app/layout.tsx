import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "İlk Yardım Kahramanları",
  description: "Çocuklar için eğlenceli ve öğretici ilk yardım eğitim platformu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={`${nunito.variable} antialiased selection:bg-primary selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
