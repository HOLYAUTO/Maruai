import { Paint } from '@/components/site/Paint';

// なぜ、この値段で塗れる？：同じ100万円がどこへ行くかを、横に積んだ棒グラフで見せる。
// 数字（約40%・約30%・約30万円・100%）はお客様（施主）にご確認いただいた内容のまま。
// 色の役割：工事に使われるお金だけ緑、中間マージンは灰色（失われるお金として後ろに下げる）。

type Segment = { key: string; label: string; note: string; pct: number; amount: string; tone: "lost" | "lost2" | "work" };

const ROWS: { who: string; sub: string; segments: Segment[] }[] = [
  {
    who: "一般的な塗装業者",
    sub: "営業会社 → 下請け → 職人",
    segments: [
      { key: "sales", label: "営業会社のマージン", note: "広告費・営業マン人件費", pct: 40, amount: "約40万円", tone: "lost" },
      { key: "sub", label: "下請け会社のマージン", note: "中間管理費・諸経費", pct: 30, amount: "約30万円", tone: "lost2" },
      { key: "work", label: "工事に使われる", note: "職人・材料", pct: 30, amount: "約30万円", tone: "work" },
    ],
  },
  {
    who: "丸愛装業",
    sub: "お客様 → 自社の職人（直接）",
    segments: [{ key: "work", label: "工事に使われる", note: "職人・材料（営業マージン0%・下請けゼロ）", pct: 100, amount: "100万円", tone: "work" }],
  },
];

const TONE: Record<Segment["tone"], { bar: string; text: string }> = {
  lost: { bar: "bg-[oklch(77%_0.01_190)]", text: "text-ink" },
  lost2: { bar: "bg-[oklch(88%_0.008_190)]", text: "text-ink" },
  work: { bar: "bg-accent rounded-r-[24px]", text: "text-accent-ink" },
};

export default function MoneyFlowSection() {
  return (
    <section id="moneyflow" className="relative overflow-x-clip bg-paper py-[var(--section-gap)]">
      <Paint kind="throw-2" className="hidden lg:block -scale-x-100 text-accent w-[36vw] max-w-[680px] right-0 bottom-[24px]" />
      <div className="container relative">
        <h2>100万円の工事費は、どこに使われるか</h2>
        <p className="lead mt-4">同じ100万円の塗装工事で、お金の行き先を比べました。</p>

        <figure className="mt-10 m-0">
          <div className="space-y-10" aria-hidden="true">
            {ROWS.map((row) => (
              <div key={row.who}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="font-display font-bold text-[1.375rem] text-ink">{row.who}</p>
                  <p className="text-sm text-muted">{row.sub}</p>
                </div>
                {/* 棒：セグメントの間に2pxの隙間 */}
                <div className="mt-3 flex gap-[2px] h-16 md:h-20">
                  {row.segments.map((seg) => (
                    <div
                      key={seg.key}
                      title={`${seg.label}：${seg.amount}（${seg.pct}%）`}
                      style={{ width: `${seg.pct}%` }}
                      className={`relative flex flex-col justify-center px-3 md:px-4 min-w-0 ${TONE[seg.tone].bar} ${TONE[seg.tone].text}`}
                    >
                      <span className="font-figure font-bold text-[1.25rem] md:text-[1.75rem] leading-none tabular-nums whitespace-nowrap">
                        {seg.pct}%
                      </span>
                      <span className="hidden sm:block mt-1 text-[0.75rem] md:text-[0.8125rem] font-bold leading-tight truncate">
                        {seg.amount}
                      </span>
                    </div>
                  ))}
                </div>
                {/* 棒の下に、各セグメントの名前と内訳 */}
                <div className="mt-2 flex gap-[2px]">
                  {row.segments.map((seg) => (
                    <p key={seg.key} style={{ width: `${seg.pct}%` }} className="min-w-0 pr-2 text-[0.75rem] md:text-sm text-ink-2 leading-snug">
                      <span className="block font-bold text-ink">{seg.label}</span>
                      <span className="hidden md:block">{seg.note}</span>
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* 読み上げ・印刷用の表 */}
          <table className="visually-hidden">
            <caption>お客様が支払う100万円の行き先</caption>
            <thead>
              <tr><th scope="col">業者</th><th scope="col">項目</th><th scope="col">割合</th><th scope="col">金額</th></tr>
            </thead>
            <tbody>
              {ROWS.flatMap((row) =>
                row.segments.map((seg) => (
                  <tr key={row.who + seg.key}>
                    <th scope="row">{row.who}</th><td>{seg.label}（{seg.note}）</td><td>{seg.pct}%</td><td>{seg.amount}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </figure>

        <p className="mt-14 text-title font-bold leading-relaxed text-ink max-w-[32em]">
          工事に使われるのは、<span className="inline-block">一般的な業者で約30万円、</span><span className="inline-block">丸愛装業なら100万円。</span><span className="inline-block">約3倍の差になります。</span>
        </p>
        <p className="mt-4 text-base text-ink-2 max-w-[44em]">
          この値段で塗れるのは、営業会社と下請けの取り分がないからです。その分を、職人の手間と材料に回しています。
        </p>
      </div>
    </section>
  );
}
