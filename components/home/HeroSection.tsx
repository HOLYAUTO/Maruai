'use client';

// ヒーロー：写真は暗くせずそのまま見せ、左下に食い込ませた白い面に見出しを置く。料金は囲まず、横に並べて書く
export default function HeroSection() {
  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.querySelector("#simulation")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="top" className="bg-paper">
      <figure className="relative m-0 h-[230px] sm:h-[320px] lg:h-[min(52svh,520px)]" data-slot="hero" data-alt="茨城県つくばみらい市の住宅街">
        <img
          src="/images/stock/tsukubamirai-street.jpg"
          width={1600}
          height={1200}
          alt="茨城県つくばみらい市の住宅街。新しい戸建てが並ぶ並木道"
          fetchPriority="high"
          style={{ objectPosition: "50% 42%" }}
        />
        <figcaption data-keep className="absolute right-0 top-0 z-[2] bg-paper px-2.5 py-1 text-[0.6875rem] leading-snug text-ink-2">
          イメージ写真（つくばみらい市の住宅街）
        </figcaption>
      </figure>

      <div className="container relative z-[3] pb-[var(--space-2xl)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-10">
          <div className="lg:col-span-8">
            {/* 和文は文節ごとに inline-block にして、語の途中で折り返さないようにする */}
            <h1 className="relative w-fit bg-paper -mt-10 lg:-mt-24 -ml-[var(--gutter)] pl-[var(--gutter)] pr-5 lg:pr-12 pt-5 lg:pt-9 text-[clamp(1.75rem,3.4vw+0.6rem,4rem)] leading-[1.4] max-w-none [&>span]:inline-block">
              <span>営業も下請けも</span><span>通さず、</span>
              <br />
              <span>自社の職人が</span><span>塗る。</span>
            </h1>
            <p className="mt-5 text-lead leading-relaxed text-ink-2 max-w-[30em] [&>span]:inline-block">
              <span>茨城県阿見町の塗装店です。</span><span>お家を見て見積もった職人が、</span><span>そのまま塗ります。</span>
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a href="#simulation" onClick={handleCtaClick} className="btn btn--primary">
                概算料金をシミュレーション
              </a>
              <a href="tel:029-886-7913" className="link text-xl font-bold tabular-nums">029-886-7913</a>
            </div>
          </div>

          {/* 料金 */}
          <div className="lg:col-span-4 lg:pt-9">
            <p className="font-bold text-ink">外壁塗装</p>
            <p className="mt-1 flex items-baseline gap-1.5 font-bold text-accent tabular-nums">
              <span className="text-[clamp(3.5rem,5.5vw,5rem)] leading-none">65</span>
              <span className="text-[1.5rem]">万円〜</span>
            </p>
            <p className="mt-2 text-sm text-ink-2">ウレタン・延床25坪・足場代込み・税抜</p>
            <p className="mt-4 pt-4 border-t border-paper-3 text-[0.9375rem] text-ink">
              保証は最長10年。診断は無料です。
              <a href="/price" className="link ml-1 whitespace-nowrap">グレード別の料金</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
