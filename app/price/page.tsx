import type { Metadata } from 'next';
import SimulationSection from '@/components/home/SimulationSection';
import { PageHero } from '@/components/site/PageHero';

export const metadata: Metadata = {
  title: '料金プラン',
  description:
    '茨城県阿見町の外壁塗装の料金。ウレタン65万円〜、シリコン75万円〜（25坪・足場込・税抜）。坪数・グレード・施工箇所で概算が出せるシミュレーター付き。',
  alternates: { canonical: '/price' },
};

// years：塗料の一般的な耐用年数の目安（業界で広く示される範囲。立地・塗料メーカーにより異なる）
// ※丸愛装業として示す年数があれば、ここを書き換える
const GRADES = [
  { jp: 'ウレタン塗装', stars: 1, yen: 65, years: [8, 10] },
  { jp: 'シリコン塗装', stars: 2, yen: 75, years: [10, 15] },
  { jp: 'ラジカル塗装', stars: 3, yen: 85, years: [12, 15] },
  { jp: 'フッ素塗装', stars: 4, yen: 95, years: [15, 20] },
  { jp: '無機塗装', stars: 5, yen: 105, years: [20, 25] },
];
// 料金に含まれるもの（サイト内の記載どおり：足場代込み・3回塗り・高圧洗浄は契約で無償・診断と見積もりは無料）
const INCLUDED = [
  { t: '足場代', d: '料金に込み' },
  { t: '3回塗り', d: '下塗り・中塗り・上塗り' },
  { t: '高圧洗浄', d: 'ご契約で無償' },
  { t: '現地診断・お見積り', d: '無料' },
];
const YEN_MAX = 110; // 料金の棒の目盛り上限（万円）
const YEARS_MAX = 25; // 耐用年数の目盛り上限（年）
// グレードが上がるほど濃くなる緑（黄から緑へ）
const BAR_TONE = ['var(--color-gold)', 'oklch(82% 0.15 115)', 'oklch(72% 0.13 145)', 'oklch(60% 0.12 160)', 'var(--color-accent)'];

// 構成：見出し → 料金と耐用年数の比較グラフ → 補足の2項 → シミュレーター
export default function PricePage() {
  return (
    <main className="relative">
      <PageHero
        pose="thumbsUp"
        title="外壁塗装、いくらかかる？"
        description="守りたい年数で選べる、明確な料金。シミュレーターでその場で概算も出せます。"
      />

      <section className="bg-paper pb-[var(--section-gap)]">
        <div className="container">
          <h2>守りたい年数で選べます</h2>
          <p className="lead mt-4">
            グレードが上がるほど、塗り替えまでの期間が長くなります。次の塗り替えまで何年持たせたいかで選ぶのがおすすめです。
          </p>

          {/* プラン比較のグラフ：料金（左）と耐用年数の目安（右）を同じ行で比べる */}
          <figure className="mt-10 m-0 border-t-bar border-ink pt-6">
            <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <span className="font-display font-bold text-title text-ink">塗料のグレード別　料金と持ちの比較</span>
              <span className="text-[0.8125rem] text-ink-2">料金：延床25坪・足場代込み・税抜</span>
            </figcaption>

            <div aria-hidden="true" className="mt-8">
              {/* 列見出しと目盛り（md 以上） */}
              <div className="hidden md:grid grid-cols-[170px_1fr_1fr] gap-x-8 pb-2 border-b border-paper-3">
                <span className="text-xs font-bold text-muted">塗料・グレード</span>
                <span className="relative text-xs font-bold text-muted">
                  料金（万円）
                  <span className="absolute inset-x-0 top-5 h-4 text-[0.6875rem] font-normal tabular-nums">
                    {[0, 50, 100].map((t) => (
                      <span key={t} className="absolute -translate-x-1/2" style={{ left: `${(t / YEN_MAX) * 100}%` }}>{t}</span>
                    ))}
                  </span>
                </span>
                <span className="relative text-xs font-bold text-muted">
                  耐用年数の目安（年）
                  <span className="absolute inset-x-0 top-5 h-4 text-[0.6875rem] font-normal tabular-nums">
                    {[0, 5, 10, 15, 20, 25].map((t) => (
                      <span key={t} className="absolute -translate-x-1/2 last:-translate-x-full" style={{ left: `${(t / YEARS_MAX) * 100}%` }}>{t}</span>
                    ))}
                  </span>
                </span>
              </div>

              <ul className="md:mt-6">
                {GRADES.map((g, i) => (
                  <li key={g.jp} className="grid grid-cols-1 md:grid-cols-[170px_1fr_1fr] gap-x-8 gap-y-3 py-4 border-b border-paper-3 last:border-b-0">
                    <div className="flex md:flex-col items-baseline md:items-start justify-between gap-1">
                      <span className="font-display font-bold text-[1.25rem] text-ink whitespace-nowrap">{g.jp.replace('塗装', '')}</span>
                      <span className="text-accent text-sm">
                        {'★'.repeat(g.stars)}
                        <span className="text-paper-3">{'★'.repeat(5 - g.stars)}</span>
                      </span>
                    </div>

                    {/* 料金の棒（0 起点） */}
                    <div className="relative flex items-center gap-3 min-w-0 bg-[linear-gradient(90deg,var(--color-paper-3)_1px,transparent_1px)] bg-[length:calc(100%*50/110)_100%]">
                      <span className="md:hidden w-10 shrink-0 text-xs text-muted">料金</span>
                      <div className="relative flex-1 h-9">
                        <div
                          title={`${g.jp}：${g.yen}万円〜`}
                          className="absolute inset-y-0 left-0 "
                          style={{ width: `${(g.yen / YEN_MAX) * 100}%`, background: BAR_TONE[i] }}
                        ></div>
                        {/* 金額は棒の内側の右端に（はみ出さないように） */}
                        <span
                          className={`absolute top-1/2 -translate-y-1/2 -translate-x-full pr-3 font-figure font-bold tabular-nums whitespace-nowrap ${i < 3 ? 'text-ink' : 'text-plate'}`}
                          style={{ left: `${(g.yen / YEN_MAX) * 100}%` }}
                        >
                          <span className="text-[1.25rem] md:text-[1.375rem]">{g.yen}</span>
                          <span className="text-sm ml-0.5">万円〜</span>
                        </span>
                      </div>
                    </div>

                    {/* 耐用年数の棒（範囲） */}
                    <div className="relative flex items-center gap-3 min-w-0">
                      <span className="md:hidden w-10 shrink-0 text-xs text-muted">持ち</span>
                      <div className="relative flex-1 h-9 bg-[linear-gradient(90deg,var(--color-paper-3)_1px,transparent_1px)] bg-[length:20%_100%]">
                        <div
                          title={`${g.jp}：${g.years[0]}〜${g.years[1]}年（目安）`}
                          className="absolute top-1/2 -translate-y-1/2 h-4 bg-ink"
                          style={{
                            left: `${(g.years[0] / YEARS_MAX) * 100}%`,
                            width: `${((g.years[1] - g.years[0]) / YEARS_MAX) * 100}%`,
                          }}
                        ></div>
                        <span
                          className={`absolute top-1/2 -translate-y-1/2 font-figure font-bold text-ink tabular-nums whitespace-nowrap text-[1.0625rem] ${
                            g.years[1] / YEARS_MAX > 0.7 ? '-translate-x-full pr-2' : 'pl-2'
                          }`}
                          style={{ left: `${((g.years[1] > YEARS_MAX * 0.7 ? g.years[0] : g.years[1]) / YEARS_MAX) * 100}%` }}
                        >
                          {g.years[0]}〜{g.years[1]}年
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* 読み上げ用の表 */}
            <table className="visually-hidden">
              <caption>外壁塗装のグレード別料金と耐用年数の目安</caption>
              <thead>
                <tr><th scope="col">塗料</th><th scope="col">グレード</th><th scope="col">料金</th><th scope="col">耐用年数の目安</th></tr>
              </thead>
              <tbody>
                {GRADES.map((g) => (
                  <tr key={g.jp}>
                    <th scope="row">{g.jp}</th><td>5段階中{g.stars}</td><td>{g.yen}万円〜</td><td>{g.years[0]}〜{g.years[1]}年</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="mt-6 pt-4 border-t border-paper-3 text-[0.8125rem] text-ink-2 leading-relaxed">
              ※料金は延床面積25坪・足場代込み・税抜。外壁塗装が基本で、屋根・軒天井・破風板・樋・雨戸などはシミュレーターで追加できます。
              <br />
              ※耐用年数は塗料の一般的な目安です。立地や日当たり、塗料メーカーによって変わります。現地診断でお住まいに合わせてご提案します。
            </p>
          </figure>

          {/* 料金に含まれるもの */}
          <div className="mt-[var(--space-2xl)]">
            <h3 className="text-title">表示の料金に含まれるもの</h3>
            <dl className="mt-5 max-w-[40rem] border-t border-paper-3">
              {INCLUDED.map((it) => (
                <div key={it.t} className="grid grid-cols-[11em_1fr] gap-x-4 py-3 border-b border-paper-3">
                  <dt className="font-bold text-ink">{it.t}</dt>
                  <dd className="m-0 text-ink-2">{it.d}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* 補足の2項 */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-x-16 gap-y-10">
            <div className="md:col-span-6">
              <h3>高圧洗浄だけでもOK</h3>
              <p className="mt-3">
                外構・駐車場・カーポートの高圧洗浄（100㎡まで）<strong className="font-bold">税込2万円</strong>。塗装をご契約のお客様は無償で実施します。
              </p>
            </div>
            <div className="md:col-span-6">
              <h3>火災保険の活用診断</h3>
              <p className="mt-3">
                風・雨・雪・雹などによる外壁・屋根の被害は、火災保険の<strong className="font-bold">風災補償</strong>の対象になる場合があります。診断は無料です。
              </p>
            </div>
          </div>
        </div>
      </section>

      <SimulationSection />
    </main>
  );
}
