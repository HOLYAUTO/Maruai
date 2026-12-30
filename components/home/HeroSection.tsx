import { Paint } from '@/components/site/Paint';
import { HeroSimLink } from './HeroSimLink';

// ヒーロー：白い壁を、まるあいくんがローラーで深い緑に塗っている。見出しは塗った面の上、料金は下の白い面
export default function HeroSection() {
  return (
    <section id="top" className="border-b border-paper-3">
      <div className="relative overflow-hidden bg-paper-2 h-[560px] sm:h-[600px] lg:h-[clamp(560px,calc(100svh-200px),700px)]">
        <div aria-hidden="true" className="roll left-0 top-[34px] lg:top-[46px] h-[230px] sm:h-[290px] lg:h-[56%] xl:h-[62%] w-[88%] sm:w-[78%] lg:w-[77%] [--end:120px] sm:[--end:190px] lg:[--end:300px]" />
        <Paint kind="burst" className="hidden lg:block text-accent-deep rotate-[140deg] w-[440px] left-[41%] top-[5%]" />
        <Paint kind="throw-1" className="text-accent w-[380px] left-[42%] top-[-4px] sm:w-[620px] sm:left-[48%] sm:top-[-40px] lg:w-[max(900px,66vw)] lg:left-[52%] lg:top-[calc(40px+56%-0.56*max(900px,66vw))]" />
        <Paint kind="burst" className="hidden lg:block text-accent w-[400px] left-[41%] bottom-[-190px]" />

        <div className="container relative z-[2] pt-[56px] lg:pt-[78px]">
          <h1 className="max-w-none text-accent-ink font-black tracking-[0.03em] text-[clamp(1.75rem,8.4vw,3.25rem)] lg:text-[clamp(3rem,4.7vw,4.5rem)] leading-[1.4]">
            営業も下請けも<br />通しません。
          </h1>
          <p className="mt-3 lg:mt-5 font-medium text-accent-ink text-[0.9375rem] sm:text-lg lg:text-xl">
            茨城県阿見町の塗装店です。
          </p>
        </div>

        <img
          src="/images/maruai/paint.webp"
          alt="ローラーを持った丸愛装業のまるあいくん"
          width={470}
          height={480}
          fetchPriority="high"
          className="absolute z-[3] max-w-none w-auto h-[280px] right-[-28px] bottom-[86px] sm:h-[400px] sm:right-[var(--gutter)] sm:bottom-0 lg:h-[76%] lg:bottom-0 lg:right-[max(var(--gutter),calc(50vw-656px))]"
        />

        <div className="absolute z-[4] inset-x-0 bottom-0 bg-paper sm:bg-transparent border-t sm:border-t-0 border-paper-3">
          <div className="container py-4 sm:pb-8 lg:pb-11 flex sm:flex-col xl:flex-row items-end sm:items-start xl:items-end gap-x-5 gap-y-3 text-ink">
          <p className="font-figure font-black leading-[0.85] whitespace-nowrap">
            <span className="text-[3.75rem] sm:text-[5rem] lg:text-[clamp(5rem,6.6vw,6.5rem)] tracking-[-0.02em]">65</span>
            <span className="text-[1.375rem] lg:text-[2rem] ml-1">万円〜</span>
          </p>
          <p className="text-[0.75rem] sm:text-base leading-[1.55]">
            外壁塗装（ウレタン）<br />延床25坪・足場代込み・税抜
          </p>
          </div>
        </div>
      </div>

      {/* 3つの入口。電話とLINEは、スマホでは画面下のバーにあるので出さない */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr_1fr] border-t border-paper-3 [&>a]:no-underline [&>a]:px-[var(--gutter)] [&>a]:py-5 lg:[&>a]:py-6">
        <HeroSimLink />
        <a href="tel:029-886-7913" className="hidden lg:block bg-plate text-ink hover:bg-paper-2">
          <span className="block text-sm text-ink-2">平日 9:00〜18:00</span>
          <span className="block mt-1 font-bold text-[1.375rem] leading-snug">電話で相談する</span>
        </a>
        <a href="https://line.me/ti/p/UxXZqXMSWE" target="_blank" rel="nofollow noopener noreferrer" className="hidden lg:block bg-plate text-ink border-l border-paper-3 hover:bg-paper-2">
          <span className="block text-sm text-ink-2">写真を送って相談できます</span>
          <span className="block mt-1 font-bold text-[1.375rem] leading-snug">LINEで相談する</span>
        </a>
      </div>
    </section>
  );
}
