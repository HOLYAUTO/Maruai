import { HeroSimLink } from './HeroSimLink';

// ヒーロー：深い緑の面に見出し、右にまるあいくん。料金は下の白い帯に置く
export default function HeroSection() {
  return (
    <section id="top" className="border-b border-paper-3">
      <div className="relative overflow-hidden bg-accent">
        <div className="container relative min-h-[440px] sm:min-h-[460px] lg:min-h-[clamp(420px,calc(100svh-400px),540px)] pt-12 sm:pt-16 lg:py-16 lg:flex lg:flex-col lg:justify-center">
          <h1 className="relative z-[1] max-w-none text-accent-ink text-[clamp(1.875rem,8.4vw,3rem)] lg:text-[clamp(3rem,4.2vw,4rem)] leading-[1.35]">
            営業も下請けも<br />通しません。
          </h1>
          <p className="relative z-[1] mt-4 lg:mt-6 text-accent-ink text-base lg:text-lg leading-relaxed sm:max-w-[20em] xl:max-w-none [&>span]:inline-block">
            <span>茨城県阿見町の塗装店です。</span><span>お家を見て見積もった職人が、</span><span>そのまま塗ります。</span>
          </p>
          <img
            src="/images/maruai/paint.webp"
            alt="ローラーを持った丸愛装業のまるあいくん"
            width={470}
            height={480}
            fetchPriority="high"
            className="absolute max-w-none w-auto h-[230px] right-0 bottom-[-12px] sm:h-[330px] sm:right-[var(--gutter)] lg:h-[88%] lg:bottom-[-3%]"
          />
        </div>
      </div>
      <div className="bg-plate">
        <div className="container py-6 lg:py-8 flex flex-wrap items-end gap-x-6 gap-y-3 text-ink">
          <p className="font-figure leading-[0.9] whitespace-nowrap tabular-nums">
            <span className="text-[3rem] lg:text-[4.5rem]">65</span>
            <span className="text-[1.375rem] lg:text-[1.75rem]">万円〜</span>
          </p>
          <p className="text-sm lg:text-base leading-[1.6] text-ink-2">
            外壁塗装（ウレタン）<br />延床25坪・足場代込み・税抜
          </p>
        </div>
      </div>

      {/* 3つの入口。電話とLINEは、スマホでは画面下のバーにあるので出さない */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr_1fr] border-t border-paper-3 [&>a]:no-underline [&>a]:px-[var(--gutter)] [&>a]:py-6 lg:[&>a]:py-6">
        <HeroSimLink />
        <a href="tel:029-886-7913" className="hidden lg:block bg-plate text-ink hover:bg-paper-2">
          <span className="block">平日 9:00〜18:00</span>
          <span className="block mt-1 font-display text-[1.375rem] leading-tight">電話で相談する</span>
        </a>
        <a href="https://line.me/ti/p/UxXZqXMSWE" target="_blank" rel="nofollow noopener noreferrer" className="hidden lg:block bg-paper text-ink border-l border-paper-3 hover:bg-paper-2">
          <span className="block">写真を送って相談できます</span>
          <span className="block mt-1 font-display text-[1.375rem] leading-tight">LINEで相談する</span>
        </a>
      </div>
    </section>
  );
}
