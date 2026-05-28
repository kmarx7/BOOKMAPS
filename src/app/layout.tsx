import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BookMap — 키워드 하나로, 읽어야 할 책의 지도를 만듭니다",
  description:
    "관심 키워드를 입력하면 AI가 전문 깊이와 사고의 확장, 두 방향으로 핵심 도서와 읽기 순서를 제시합니다.",
  openGraph: {
    title: "BookMap",
    description: "키워드 하나로, 읽어야 할 책의 지도를 만듭니다.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
