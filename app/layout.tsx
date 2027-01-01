import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Noto_Serif_KR } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MotionProvider } from "@/components/motion-provider";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/lib/site";

// 한글 글자 조각은 unicode-range 로 나뉘어 필요한 것만 내려받는다.
const display = Noto_Serif_KR({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-noto-serif-kr",
  display: "swap",
  preload: false,
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  preload: false,
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.author.name, url: site.url }],
  creator: site.author.name,
  publisher: site.name,
  keywords: [
    "AI 툴",
    "AI 자동화",
    "생산성",
    "프롬프트",
    "ChatGPT",
    "Claude",
    "노코드 자동화",
    "업무 자동화",
    "하루다섯",
  ],
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": [{ url: "/feed.xml", title: `${site.name} RSS` }],
    },
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [
      {
        url: site.ogImage,
        width: 1200,
        height: 630,
        alt: site.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [site.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
  ...(site.adsense.client
    ? { other: { "google-adsense-account": site.adsense.client } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#fdfdfd",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={`${display.variable} ${mono.variable}`}>
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* 방문자 수 카운터(countapi). 첫 방문에서 숫자가 늦게 뜨지 않게 미리 연결한다. */}
        <link rel="preconnect" href="https://countapi.mileshilliard.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        {/* AI 검색과 요약 도구가 읽는 사이트 안내문. */}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt" />
      </head>
      <body className="flex min-h-screen flex-col bg-canvas text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-surface"
        >
          본문으로 건너뛰기
        </a>

        <MotionProvider>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>

        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": `${site.url}/#website`,
              url: site.url,
              name: site.name,
              description: site.description,
              inLanguage: "ko-KR",
              publisher: { "@id": `${site.url}/#person` },
            },
            {
              "@context": "https://schema.org",
              "@type": "Person",
              "@id": `${site.url}/#person`,
              name: site.author.name,
              url: `${site.url}/about/`,
              email: site.contactEmail,
              description: site.author.bio,
              knowsAbout: ["AI 도구", "업무 자동화", "생산성", "프롬프트 엔지니어링"],
            },
          ]}
        />

        {site.adsense.client ? (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.adsense.client}`}
            crossOrigin="anonymous"
          />
        ) : null}
      </body>
    </html>
  );
}
