import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "J&M솔루션 | MES 구축 전문기업",
    template: "%s | J&M솔루션",
  },
  description:
    "제조 데이터를 연결하고 생산성을 혁신합니다. J&M솔루션은 MES 구축/고도화, 스마트공장 정부지원사업 대응, 현장 중심 컨설팅을 제공하는 B2B 스마트팩토리 전문기업입니다.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "J&M솔루션 | MES 구축 전문기업",
    description:
      "MES 구축/고도화, 스마트공장 정부지원사업 대응, 제조 데이터 기반 생산성 혁신.",
    type: "website",
    locale: "ko_KR",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="bg-grid pointer-events-none fixed inset-0 opacity-25" />
        <div className="relative flex min-h-dvh flex-col">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
