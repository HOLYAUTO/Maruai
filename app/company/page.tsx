import type { Metadata } from 'next';
import { PageHero } from '@/components/site/PageHero';
import WorkLocator from '@/components/examples/WorkLocator';
import { SERVICE_AREAS } from '@/lib/area';

export const metadata: Metadata = {
  title: '会社概要',
  description: '株式会社 丸愛装業の会社概要・代表挨拶。茨城県稲敷郡阿見町。完全自社施工で外壁塗装・屋根塗装を行います。',
  alternates: { canonical: '/company' },
};

const CORP: [string, React.ReactNode][] = [
  ['社名', '株式会社 丸愛装業'],
  ['代表者', '代表取締役　小林 力也'],
  ['所在地', '〒300-0325　茨城県稲敷郡阿見町上条888'],
  [
    '電話 / FAX',
    <>
      <span className="inline-block">029-886-7913 ／</span> <span className="inline-block">FAX 029-886-5499</span>
      <span className="mt-2 block text-sm text-muted">
        ※電話勧誘はお断りしています。弊社では電話勧誘による契約は締結いたしません。特定商取引に関する法律 第17条により、再勧誘は禁止されています。
      </span>
    </>,
  ],
  ['受付時間', '平日 9:00〜18:00'],
  ['施工内容', '外壁塗装・屋根塗装・コーキング・防水工事'],
  ['対応エリア', `${SERVICE_AREAS.join('・')}（60分圏内）`],
  [
    '保有資格',
    <>
      1級塗装技能士（建築塗装作業）　代表取締役 小林 力也
      <span className="block">合格通知番号：08-0029（令和8年10月2日 合格）</span>
    </>,
  ],
  [
    '登録',
    <>
      株式会社日本住宅保証検査機構（JIO）「リフォームかし保険」登録事業者
      <span className="block">登録事業者番号：A8102981（登録期間 2026年7月〜2027年7月末日）</span>
    </>,
  ],
  ['所属', '一般社団法人 全国優良リフォーム 会員'],
];

// 資格・登録。賞状・証書を新しく受けたら、ここに1件ずつ足す（名称・番号・日付は証書の記載どおりに）。
const CREDENTIALS: {
  
  issuer: string;
  name: string;
  rows: [string, string][];
}[] = [
  {
   
    issuer: '国家資格（技能検定）',
    name: '1級塗装技能士（建築塗装作業）',
    rows: [
      ['合格通知番号', '08-0029'],
      ['合格日', '令和8年10月2日'],
      ['取得者', '代表取締役 小林 力也'],
    ],
  },
  {
   
    issuer: '株式会社日本住宅保証検査機構（JIO）',
    name: 'リフォームかし保険 登録事業者',
    rows: [
      ['登録事業者番号', 'A8102981'],
      ['登録年月日', '2026年7月16日'],
      ['登録期間', '2026年7月〜2027年7月末日'],
    ],
  },
];

// 代表の写真。用意できたら public/images/ に置いてパスを入れると、プロフィール枠の代わりに写真を表示する。
// 例: const REP_PHOTO: string | null = '/images/representative.jpg';
const REP_PHOTO: string | null = null;

// 写真がない間に表示する、代表の約束ごと（旧公式サイトに記載の内容）
const REP_POINTS = [
  { text: '国家資格 1級塗装技能士（建築塗装作業）' },
  { text: '営業・下請けのいない完全自社施工' },
  { text: 'ご相談からアフターフォローまで代表が担当' },
  { text: 'すぐ駆けつけられる60分圏内に限定して施工' },
];

// 構成：PageHero → 代表挨拶（プロフィールのカード ＋ 挨拶文）→ 資格と登録（証書の名称・番号）→ 会社概要（表 ＋ 所在地の地図）
export default function CompanyPage() {
  return (
    <main className="relative">
      <PageHero
        title="会社概要"
        description={
          // 文節ごとに inline-block にして「へ。」だけが次の行に落ちないようにする
          <span className="[&>span]:inline-block">
            <span>街の塗装屋さんから、</span><span>知り合いの塗装屋さんへ。</span>
            <span>最高の仕上がりを、</span><span>適正価格で。</span>
          </span>
        }
      />

      {/* 代表挨拶 */}
      <section className="bg-paper pb-[var(--section-gap)]">
        <div className="container">
          <h2 className="max-w-none">代表挨拶</h2>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-10 items-start">
            {/* 代表のプロフィール */}
            <div className="lg:col-span-5">
              {REP_PHOTO ? (
                <figure className="m-0">
                  <div className="photo relative aspect-[4/5]" data-slot="representative">
                    <img src={REP_PHOTO} alt="株式会社 丸愛装業 代表取締役 小林 力也" width={800} height={1000} />
                  </div>
                </figure>
              ) : null}
              <div className={`border-t-bar border-ink pt-6 ${REP_PHOTO ? "mt-4" : ""}`}>
                <div className="flex items-center gap-4">
                  <img
                    src="/images/maruai/logo-mark.png"
                    alt=""
                    width={64}
                    height={64}
                    className="shrink-0 w-16 h-16"
                  />
                  <div>
                    <p className="text-sm text-ink-2">株式会社 丸愛装業　代表取締役</p>
                    <p className="mt-1 font-display font-bold text-[1.875rem] leading-tight text-ink">小林 力也</p>
                  </div>
                </div>
                <ul className="mt-6 border-t border-paper-3">
                  {REP_POINTS.map((p) => (
                    <li key={p.text} className="border-b border-paper-3 py-3 text-[0.9375rem] text-ink">
                      <span>{p.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 挨拶文 */}
            <div className="lg:col-span-6 lg:col-start-7">
              <figure className="m-0 relative">
                <blockquote className="m-0">
                  <p className="font-display font-bold text-[clamp(1.5rem,1.6vw+1rem,2.25rem)] leading-[1.5] text-ink [&>span]:inline-block">
                    <span>「期待しているよ」</span>
                    <br />
                    <span>その言葉に、</span>
                    <span>真っ直ぐ応えたくて。</span>
                  </p>
                </blockquote>
              </figure>
              <div className="mt-8 space-y-5 text-base text-ink-2 leading-[1.9] max-w-[38em]">
                <p>100万円を貯めるのに、3年、5年とかかる方も少なくありません。その大切なお金で行う外壁塗装が、本当に信頼できる業者に任せられているか。私はそこを一番に考えています。</p>
                <p>営業会社が請けた工事では、職人に渡る材料費や工賃が削られ、どう頑張っても良い仕事ができない。その悔しさが、独立の原点です。小さな会社だからこそ、一件一件に真心を込めて対応します。</p>
              </div>
              <p className="mt-8 flex items-center justify-end gap-3 text-sm text-ink-2">
                株式会社 丸愛装業　代表取締役
                <span className="font-display font-bold text-[1.5rem] text-ink">小林 力也</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 資格・登録：証書に書かれた名称と番号 */}
      <section className="bg-paper-2 border-t border-paper-3 py-[var(--section-gap)]">
        <div className="container">
          <h2>資格と登録</h2>
          <ul className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
            {CREDENTIALS.map((c) => (
              <li key={c.name} className="border-t-bar border-ink pt-6">
                <div className="flex items-start gap-4">
                  <div className="min-w-0">
                    <p className="text-sm text-ink-2">{c.issuer}</p>
                    <p className="mt-1 font-display font-bold text-title text-ink leading-snug">{c.name}</p>
                  </div>
                </div>
                <dl className="mt-6 grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 sm:gap-x-8 gap-y-2 border-t border-paper-3 pt-5 text-sm sm:text-[0.9375rem]">
                  {c.rows.map(([k, v]) => (
                    <div key={k} className="contents">
                      <dt className="text-ink-2 whitespace-nowrap">{k}</dt>
                      <dd className="m-0 font-medium text-ink tabular-nums">{v}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 会社概要：表と、所在地の地図 */}
      <section className="bg-paper border-t border-paper-3 py-[var(--section-gap)]">
        <div className="container">
          <h2>会社の情報</h2>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-8 items-start">
            <dl className="lg:col-span-7 border-t-bar border-ink">
              {CORP.map(([k, v]) => (
                <div key={String(k)} className="grid grid-cols-1 sm:grid-cols-[9em_minmax(0,1fr)] border-b border-paper-3 ">
                  <dt className="pt-4 sm:py-4 text-sm font-bold text-ink">{k}</dt>
                  <dd className="m-0 pb-4 pt-1 sm:py-4 text-[0.9375rem] text-ink-2 tabular-nums">{v}</dd>
                </div>
              ))}
              <div className="grid grid-cols-1 sm:grid-cols-[9em_minmax(0,1fr)] border-b border-paper-3">
                <dt className="pt-4 sm:py-4 text-sm font-bold text-ink">公式SNS</dt>
                <dd className="m-0 pb-4 pt-1 sm:py-4 flex flex-wrap gap-x-5 gap-y-1 text-[0.9375rem]">
                  <a href="https://line.me/ti/p/UxXZqXMSWE" target="_blank" rel="nofollow noopener noreferrer" className="link inline-flex items-center gap-1.5">
                    <i className="ri-line-fill" aria-hidden="true"></i>公式LINE
                  </a>
                  <a href="https://www.instagram.com/maruaisougyou" target="_blank" rel="nofollow noopener noreferrer" className="link inline-flex items-center gap-1.5 whitespace-nowrap">
                    <i className="ri-instagram-line" aria-hidden="true"></i>@maruaisougyou
                  </a>
                </dd>
              </div>
            </dl>

            <div className="lg:col-span-5">
              <p className="flex items-center gap-2 font-display font-bold text-title text-ink">
                所在地
              </p>
              <WorkLocator location="茨城県阿見町" className="mt-4" />
              <p className="mt-4 text-[0.9375rem] text-ink leading-relaxed">
                〒300-0325
                <br />
                茨城県稲敷郡阿見町上条888
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=%E8%8C%A8%E5%9F%8E%E7%9C%8C%E7%A8%B2%E6%95%B7%E9%83%A1%E9%98%BF%E8%A6%8B%E7%94%BA%E4%B8%8A%E6%9D%A1888"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary w-full mt-5"
              >
                Googleマップで開く
              </a>
              <p className="mt-3 text-xs text-muted">地図：国土数値情報（行政区域データ）・国土地理院ベクトルタイルを加工して作成</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
