import { MobileCtaBar } from '@/components/site/MobileCtaBar';
import type { Metadata } from 'next';
import { Dela_Gothic_One, M_PLUS_1p, Yuji_Syuku } from 'next/font/google';
import 'remixicon/fonts/remixicon.css';
import './globals.css';
import { Navbar } from '@/components/site/Navbar';
import { SiteFooter } from '@/components/site/SiteFooter';
import { FloatingMaruai } from '@/components/feature/FloatingMaruai';
import { JsonLd } from '@/components/JsonLd';
import { PaintIntro } from '@/components/PaintIntro';
import { localBusinessJsonLd, SITE, IS_PRODUCTION } from '@/lib/seo';

// 本文は M PLUS 1p（500 と 800）、見出し・料金・電話番号は Dela Gothic One。
// CSS 変数は app/tokens.css の --font-* が参照する。
const gothic = M_PLUS_1p({
  weight: ['500', '800'],
  subsets: ['latin'],
  variable: '--font-gothic',
  display: 'swap',
  preload: false,
});

const sign = Dela_Gothic_One({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-sign',
  display: 'swap',
  preload: false,
});

// オープニングの社名（筆文字）。使う4文字の分だけ読み込まれる。差し替わりのチラつきを避けて block
const brush = Yuji_Syuku({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-brush',
  display: 'block',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: '阿見町の外壁塗装・屋根塗装は丸愛装業｜完全自社施工で適正価格 茨城県',
    template: '%s｜株式会社 丸愛装業',
  },
  description:
    '茨城県阿見町の外壁塗装・屋根塗装専門店「株式会社丸愛装業」。営業会社・下請け業者なしの完全自社施工で中間マージンゼロ。適正価格で最高品質の塗装を実現。無料見積もり・火災保険診断受付中。',
  keywords: [
    '外壁塗装', '屋根塗装', '阿見町', '茨城県', '丸愛装業', '塗装専門店',
    'コーキング', '防水工事', '適正価格', '自社施工', '無料見積もり', '火災保険', '料金シミュレーション',
  ],
  alternates: { canonical: '/' },
  robots: IS_PRODUCTION ? undefined : { index: false, follow: false },
  openGraph: {
    type: 'website',
    siteName: '株式会社丸愛装業',
    locale: 'ja_JP',
    images: ['/ogp.jpg'],
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${gothic.variable} ${sign.variable} ${brush.variable}`} suppressHydrationWarning>
      <head>
        {/* オープニングは1セッション1回：描画前に判定してチラつきを防ぐ */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{if(sessionStorage.getItem('maruai-intro-seen'))document.documentElement.classList.add('pi-off')}catch(e){}",
          }}
        />
      </head>
      <body>
        <PaintIntro />
        <Navbar />
        {children}
        <SiteFooter />
        <MobileCtaBar />
        <FloatingMaruai />
        <JsonLd data={localBusinessJsonLd} />
      </body>
    </html>
  );
}
