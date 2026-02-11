import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { siteConfig } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: '멘헤라 가이드 | 감정 관리 실전 정보',
    template: '%s | 멘헤라 가이드'
  },
  description: siteConfig.description
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        {process.env.NEXT_PUBLIC_GA4_ID ? (
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA4_ID}`}
            strategy="afterInteractive"
          />
        ) : null}
        {process.env.NEXT_PUBLIC_GA4_ID ? (
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${process.env.NEXT_PUBLIC_GA4_ID}');`}
          </Script>
        ) : null}
        {process.env.NEXT_PUBLIC_NAVER_ANALYTICS_SRC ? (
          <Script src={process.env.NEXT_PUBLIC_NAVER_ANALYTICS_SRC} strategy="afterInteractive" />
        ) : null}
        <Navbar />
        <main className="container-base py-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
