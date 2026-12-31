import { StepList } from '@/components/site/StepList';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SERVICE_LIST } from '@/lib/services';
import { PageHero } from '@/components/site/PageHero';

export const metadata: Metadata = {
  title: 'サービス・施工内容',
  description: '外壁塗装・屋根塗装・コーキング・防水工事。茨城県阿見町の完全自社施工。塗装工事をお考えなら、もう一社お見積もりを。',
  alternates: { canonical: '/services' },
};

const FLOW = [
  { t: 'ご相談', d: 'LINE・電話・フォームからお気軽に。' },
  { t: '現地診断', d: '代表が直接、外壁・屋根を点検します。' },
  { t: 'お見積り', d: '内訳の明確な、適正価格をご提示。' },
  { t: '施工', d: '自社の職人が、丁寧に塗り上げます。' },
  { t: 'アフター', d: '最長10年保証で、その後も安心。' },
];

// 和文の見出しを語の途中で折り返さないよう、括弧の前で分けて inline-block にする
function splitName(name: string) {
  return name.split(/(?=（)/).map((part) => (
    <span key={part} className="inline-block">
      {part}
    </span>
  ));
}

// sections: Rows（4つのサービス、写真があれば左列に）· Band paper-2（2つの補足）· Steps（<ol> 5段）
export default function ServicesPage() {
  return (
    <main className="relative">
      <PageHero
        title="頼める工事と費用"
        description="外壁塗装・屋根塗装・コーキング・防水工事。塗装工事をお考えなら、もう一社お見積もりを取りませんか。"
      />

      {/* Rows：名前と費用を1〜5列、説明とサインを6〜12列。行の間は細い罫 */}
      <section className="bg-paper pb-[var(--section-gap)]">
        <div className="container">
          {SERVICE_LIST.map((s) => (
            <article
              key={s.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-6 py-10 md:py-14 border-b border-paper-3 first:pt-0"
            >
              <div className="lg:col-span-5">
                <h2>{splitName(s.name)}</h2>
                <p className="mt-2 text-base font-bold text-accent tabular-nums">{s.priceFrom}</p>
                {s.image ? (
                  <figure className="mt-8 m-0">
                    <div
                      className="photo aspect-[3/2]"
                      data-slot="service"
                      data-alt={s.imageAlt ?? `${s.name}の施工写真`}
                    >
                      <img src={s.image} alt={s.imageAlt ?? `${s.name}の施工写真`} loading="lazy" style={{ objectPosition: s.imagePosition ?? "50% 15%" }} />
                    </div>
                    {s.imageIsStock && <figcaption className="mt-2 label">イメージ写真</figcaption>}
                  </figure>
                ) : null}
              </div>
              <div className="lg:col-span-7">
                <p className="lead">{s.lead}</p>
                <ul className="mt-6 list-disc pl-5 space-y-1.5 marker:text-accent">
                  {s.symptoms.map((sym) => (
                    <li key={sym} className="text-base text-ink">
                      <span>{sym}</span>
                    </li>
                  ))}
                </ul>
                <Link href={`/services/${s.slug}`} className="btn btn--secondary mt-6 whitespace-nowrap">
                  <span className="visually-hidden">{s.name}を</span>詳しく見る
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 補足の2項 */}
      <section className="bg-paper-2 border-y border-paper-3 py-[var(--section-gap-s)]">
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
          <div>
            <h3>高圧洗浄だけでもOK</h3>
            <p className="mt-3 flex items-baseline gap-1.5 font-figure font-bold text-ink tabular-nums">
              <span className="text-[2.75rem] leading-none">2</span>
              <span className="font-display text-xl">万円</span>
              <span className="ml-2 text-sm font-body font-medium text-ink-2">税込・100㎡まで</span>
            </p>
            <p className="mt-3 text-[0.9375rem] text-ink-2">
              外構・駐車場・カーポートの高圧洗浄（100㎡まで）<strong className="font-bold text-ink">税込2万円</strong>。塗装をご契約のお客様は無償で実施します。
            </p>
          </div>
          <div>
            <h3>火災保険の活用診断</h3>
            <p className="mt-3 text-[0.9375rem] text-ink-2">
              風・雨・雪・雹などによる外壁・屋根の被害は、火災保険の<strong className="font-bold text-ink">風災補償</strong>の対象になる場合があります。診断は無料です。
            </p>
          </div>
        </div>
      </section>

      {/* ご依頼の流れ：番号付きの一覧 */}
      <section className="bg-paper py-[var(--section-gap)]">
        <div className="container">
          <h2>無理な営業は、一切しません。</h2>
          <StepList steps={FLOW} className="mt-10" />
        </div>
      </section>
    </main>
  );
}
