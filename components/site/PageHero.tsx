import type { ReactNode } from 'react';

/**
 * 二次ページ共通のヒーロー（hero: Banner）。
 * 画面の半分ほどの高さに見出しと一文だけを置き、最初のセクションが折り目より上に見える。
 */
export function PageHero({
  title,
  description,
  children,
}: {
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="bg-paper-2 border-b border-paper-3 mb-[var(--space-xl)] md:mb-[var(--space-2xl)]">
      <div className="container pt-[var(--space-xl)] md:pt-[var(--space-3xl)] pb-[var(--space-xl)] md:pb-[var(--space-2xl)]">
        <h1 className="text-[clamp(1.75rem,1.8vw+1rem,2.75rem)]">{title}</h1>
        {description && <p className="lead mt-4 md:mt-5">{description}</p>}
        {children}
      </div>
    </section>
  );
}
