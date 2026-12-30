import { Paint } from '@/components/site/Paint';
import type { ReactNode } from 'react';
import { MARUAI_IMAGES } from '@/lib/maruai';

/**
 * 二次ページ共通のヒーロー（hero: Banner）。
 * 画面の半分ほどの高さに見出しと一文だけを置き、最初のセクションが折り目より上に見える。
 */
export function PageHero({
  title,
  description,
  children,
  pose,
}: {
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** 右下に立つまるあいくん。お問い合わせのように、人が迎える場面でだけ使う */
  pose?: 'main' | 'thumbsUp' | 'wave';
}) {
  return (
    <section className="relative overflow-hidden bg-paper-2 border-b border-paper-3 mb-[var(--space-xl)] md:mb-[var(--space-2xl)]">
      {/* ローラーで一塗りした緑の面。右端のかすれに文字がかからないよう、文章の幅を抑える */}
      <div aria-hidden="true" className="roll left-0 inset-y-5 md:inset-y-7 w-[calc(100%-8px)] md:w-[78%] [--end:56px] md:[--end:190px]" />
      <Paint kind="throw-2" className="text-accent w-[230px] right-[-120px] top-[-6px] md:w-[660px] md:left-[62%] md:right-auto md:top-1/2 md:-translate-y-[58%]" />
      <div className="container relative py-[calc(var(--space-xl)+12px)] md:py-[calc(var(--space-2xl)+4px)]">
        <h1 className="relative z-[1] text-accent-ink max-md:pr-8">{title}</h1>
        {description && <p className="lead relative z-[1] mt-4 md:mt-5 max-md:pr-10 md:max-w-[28em] !text-accent-ink">{description}</p>}
        {children}
        {pose && <img src={MARUAI_IMAGES[pose]} alt="" width={476} height={480} className="hidden md:block absolute right-[var(--gutter)] bottom-0 w-auto h-[min(92%,200px)]" />}
      </div>
    </section>
  );
}
