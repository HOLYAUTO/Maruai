'use client';

// ヒーロー：写真は暗くせずそのまま見せ、左下に食い込ませた白い面に見出しを置く。料金は囲まず、横に並べて書く
export default function HeroSection() {
  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.querySelector("#simulation")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="top" className="bg-paper">
      <figure className="relative m-0 h-[52svh] min-h-[300px] lg:h-[min(72svh,760px)]" data-slot="hero" data-alt="茨城県つくばみらい市の住宅街">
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-14">
          <div className="lg:col-span-8">
            {/* 和文は文節ごとに inline-block にして、語の途中で折り返さないようにする */}
            <h1 className="relative w-fit bg-paper -mt-12 lg:-mt-28 -ml-[var(--gutter)] pl-[var(--gutter)] pr-5 lg:pr-12 pt-7 lg:pt-12 text-[clamp(1.625rem,2.7vw+0.55rem,3.25rem)] leading-[1.65] max-w-none [&>span]:inline-block">
              <span>営業も下請けも</span><span>通さず、</span>
              <br />
              <span>自社の職人が</span><span>塗る。</span>
            </h1>
            <p className="mt-5 text-lead leading-[2] text-ink-2 max-w-[30em] [&>span]:inline-block">
              <span>茨城県阿見町の塗装店です。</span><span>お家を見て見積もった職人が、</span><span>そのまま塗ります。</span>
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a href="#simulation" onClick={handleCtaClick} className="btn btn--primary">
                概算料金をシミュレーション
              </a>
              <a href="tel:029-886-7913" className="link text-xl font-bold tabular-nums">029-886-7913</a>
            </div>
          </div>

          {/* 料金 */}
          <div className="lg:col-span-4 lg:pt-14">
            <p className="text-sm text-ink-2">外壁塗装</p>
            <p className="mt-3 flex items-baseline gap-2 font-bold text-ink tabular-nums">
              <span className="text-[clamp(3rem,4.4vw,4rem)] leading-none">65</span>
              <span className="text-lg">万円〜</span>
            </p>
            <p className="mt-4 text-sm text-ink-2">ウレタン・延床25坪・足場代込み・税抜</p>
            <p className="mt-4 pt-4 border-t border-paper-3 text-[0.9375rem] text-ink">
              保証は最長10年。診断は無料です。<br />
              <a href="/price" className="link whitespace-nowrap">グレード別の料金</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
