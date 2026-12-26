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
  pose = 'main',
}: {
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** 右下に立つまるあいくん（腰から上の絵） */
  pose?: 'main' | 'thumbsUp' | 'wave';
}) {
  return (
    <section className="bg-gold border-b-bar border-ink mb-[var(--space-xl)] md:mb-[var(--space-2xl)]">
      <div className="container relative min-h-[190px] md:min-h-[300px] pt-[var(--space-xl)] md:pt-[var(--space-3xl)] pb-[var(--space-xl)] md:pb-[var(--space-2xl)]">
        <h1 className="relative z-[1] text-[clamp(1.875rem,3.2vw+0.75rem,3.75rem)]">{title}</h1>
        {description && <p className="lead relative z-[1] mt-4 md:mt-5 text-ink md:max-w-[28em]">{description}</p>}
        {children}
        <img src={MARUAI_IMAGES[pose]} alt="" width={476} height={480} className="hidden md:block absolute right-[var(--gutter)] bottom-0 w-auto h-[min(92%,300px)]" />
      </div>
    </section>
  );
}
