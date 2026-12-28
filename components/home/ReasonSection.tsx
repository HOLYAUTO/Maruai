import { NoSolicitation } from '@/components/site/NoSolicitation';

// 塗り替えどき：築年数の目安、劣化サインの一覧表、無料診断・火災保険
const reasons = [
  {
    title: "外壁のはがれ",
    severity: "危険",
    desc: "塗膜が浮き、ひび割れ、めくれが発生。放置すると雨水が内部に侵入し、建物の構造材が腐食する恐れがあります。",
    consequence: "雨水浸入から、柱・梁の腐食へ",
  },
  {
    title: "白い粉がつく",
    severity: "注意",
    desc: "触ると白い粉が手につく「チョーキング現象」。塗膜が劣化して、防水性が落ちてきたサインです。",
    consequence: "防水性喪失から、外壁内部の劣化へ",
  },
  {
    title: "ひび割れ",
    severity: "危険",
    desc: "外壁にできたクラック（ひび割れ）から雨水が侵入。冬場は凍結膨張でさらに亀裂が拡大し、建物の寿命を縮めます。",
    consequence: "亀裂拡大から、構造躯体の損傷へ",
  },
  {
    title: "カビ・コケ・染み",
    severity: "注意",
    desc: "外壁に出たカビやコケは見た目を損ねます。湿気の多い北側に出やすい傾向です。",
    consequence: "美観損失から、資産価値の低下へ",
  },
];

export default function ReasonSection() {
  return (
    <section id="reason" className="bg-paper py-[var(--section-gap)]">
      <div className="container">
        <h2>築7〜10年が、塗り替えの目安です</h2>
        <p className="lead mt-4">
          7〜10年メンテナンスをしていないお家は、下のような傷みが出始めているかもしれません。早めに直すほうが、結果的に費用を抑えられます。
        </p>

        {/* 築年数の目安：0年 → 7〜10年（塗り替えどき） → それ以降（劣化が進む） */}
        <figure className="mt-10 m-0">
          <figcaption className="visually-hidden">築年数と、外壁の状態の目安</figcaption>
          <div className="relative" aria-hidden="true">
            {/* 帯：0〜7年 きれい / 7〜10年 塗り替えどき / 10年〜 劣化が進む */}
            <div className="flex h-5 gap-[2px]">
              <div className="w-[46.6%] bg-[oklch(83%_0.035_167)]"></div>
              <div className="w-[20%] bg-accent"></div>
              <div className="flex-1 bg-[oklch(74%_0.01_190)]"></div>
            </div>
            {/* 目盛り */}
            <div className="relative h-8 mt-2 text-sm font-figure font-bold text-ink-2 tabular-nums">
              {[
                ["0", 0],
                ["7年", 46.6],
                ["10年", 66.6],
                ["15年", 100],
              ].map(([t, x]) => (
                <span
                  key={t as string}
                  className="absolute top-0 -translate-x-1/2 first:translate-x-0 last:-translate-x-full whitespace-nowrap"
                  style={{ left: `${x}%` }}
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-[46.6%_20%_1fr] gap-[2px] text-[0.8125rem] md:text-sm leading-snug">
              <p className="pr-3"><span className="block font-bold text-ink">まだきれい</span><span className="text-ink-2">塗膜が外壁を守っている</span></p>
              <p className="pr-2"><span className="block font-bold text-accent">塗り替えどき</span><span className="text-ink-2">劣化サインが出始める</span></p>
              <p className="pl-2"><span className="block font-bold text-ink">劣化が進む</span><span className="text-ink-2">補修費がかさむ</span></p>
            </div>
          </div>
          <p className="visually-hidden">築0〜7年はまだきれい、7〜10年は劣化サインが出始める塗り替えどき、10年を過ぎると劣化が進み補修費がかさみます。</p>
        </figure>

        {/* 劣化サイン：症状ごとに、状態と放置した場合を横に並べる */}
        <ul className="mt-14 border-t-bar border-ink">
          {reasons.map((r) => (
            <li key={r.title} className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-2 py-8 border-b border-paper-3">
              <h3 className="md:col-span-3 text-[1.1875rem]">
                {r.title}
                <span className={`ml-3 font-body font-bold text-sm whitespace-nowrap ${r.severity === "危険" ? "text-error" : "text-muted"}`}>{r.severity}</span>
              </h3>
              <p className="md:col-span-6 text-base text-ink-2">{r.desc}</p>
              <p className="md:col-span-3 text-[0.9375rem] text-ink">
                <span className="md:block text-sm text-muted">放っておくと</span>{" "}
                {r.consequence}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-12">
          <div className="md:col-span-5">
            <h3>気になるところは、無料で診断します</h3>
            <p className="mt-3 text-base text-ink-2">
              外壁の傷みは、見えないところから進んでいることもあります。気になるところがあれば、まず見せてください。
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="#contact" className="btn btn--secondary">無料相談を申し込む</a>
              <a href="tel:029-886-7913" className="link text-lg font-bold tabular-nums">029-886-7913</a>
            </div>
            <NoSolicitation small className="mt-5" />
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <h3>火災保険が使えることもあります</h3>
            <p className="mt-3 text-base text-ink-2">
              風災補償が付いていれば、台風や強風による損傷が補償の対象になる場合があります。飛んできた物が外壁や屋根に当たった、突発的な事故も補償される可能性があります。
            </p>
            <p className="mt-3 text-base text-ink">保険が使えるかどうかも、無料で診断します。</p>
          </div>
        </div>
      </div>
    </section>
  );
}
