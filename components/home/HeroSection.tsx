import { HeroSimLink } from './HeroSimLink';

// ヒーロー：白い壁を、まるあいくんがローラーで深い緑に塗っている。見出しは塗った面の上、料金は下の白い面
const PAINT = "M0 46 L1078 34 L1100 41 L1092 47 L1060 56 L1059 67 L1061 77 L1085 83 L1064 98 L1099 106 L1095 122 L1122 132 L1114 138 L1066 146 L1077 153 L1068 167 L1099 179 L1093 189 L1060 195 L1102 202 L1077 212 L1087 224 L1110 233 L1073 246 L1092 258 L1106 274 L1123 282 L1084 289 L1066 303 L1059 313 L1108 326 L1116 338 L1103 347 L1095 359 L1113 370 L1088 386 L1060 399 L1100 412 L1112 429 L1040 432 L0 444Z";
const STREAKS = "M1130 60h69v2h-37ZM1123 83h27v2h-50ZM1122 106h37v4h-55ZM1120 129h53v4h-55ZM1143 152h85v3h-35ZM1129 175h86v6h-24ZM1123 198h36v3h-38ZM1136 221h38v2h-36ZM1129 244h62v6h-47ZM1133 267h66v5h-20ZM1145 290h78v5h-52ZM1130 313h49v2h-45ZM1120 336h23v3h-25ZM1128 359h22v2h-24ZM1121 382h46v2h-55ZM1136 405h29v3h-33Z";

export default function HeroSection() {
  return (
    <section id="top" className="border-b border-paper-3">
      <div className="relative overflow-hidden bg-paper-2 h-[560px] sm:h-[600px] lg:h-[clamp(560px,calc(100svh-200px),700px)]">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1440 700" preserveAspectRatio="none" aria-hidden="true">
          <path className="fill-accent" d={PAINT} />
          <path className="fill-accent" d={STREAKS} />
          <path d="M0 120H1060M0 214H1070M0 318H1050M0 376H1040" className="stroke-accent-deep" strokeWidth="1.5" opacity="0.4" />
        </svg>

        <div className="container relative z-[2] pt-[56px] lg:pt-[78px]">
          <h1 className="max-w-none text-accent-ink font-black tracking-[0.03em] text-[clamp(1.75rem,8.4vw,3.25rem)] lg:text-[clamp(3rem,4.7vw,4.5rem)] leading-[1.4]">
            営業も下請けも<br />通しません。
          </h1>
          <p className="mt-3 lg:mt-5 font-medium text-accent-ink text-[0.9375rem] sm:text-lg lg:text-xl">
            茨城県阿見町の塗装店です。
          </p>
        </div>

        <img
          src="/images/maruai/paint.webp"
          alt="ローラーを持った丸愛装業のまるあいくん"
          width={470}
          height={480}
          fetchPriority="high"
          className="absolute z-[3] max-w-none w-auto h-[280px] right-[-28px] bottom-[86px] sm:h-[400px] sm:right-[var(--gutter)] sm:bottom-0 lg:h-[76%] lg:bottom-0 lg:right-[max(var(--gutter),calc(50vw-656px))]"
        />

        <div className="absolute z-[4] inset-x-0 bottom-0 bg-paper sm:bg-transparent border-t sm:border-t-0 border-paper-3">
          <div className="container py-4 sm:pb-8 lg:pb-11 flex sm:flex-col xl:flex-row items-end sm:items-start xl:items-end gap-x-5 gap-y-3 text-ink">
          <p className="font-figure font-black leading-[0.85] whitespace-nowrap">
            <span className="text-[3.75rem] sm:text-[5rem] lg:text-[clamp(5rem,6.6vw,6.5rem)] tracking-[-0.02em]">65</span>
            <span className="text-[1.375rem] lg:text-[2rem] ml-1">万円〜</span>
          </p>
          <p className="text-[0.75rem] sm:text-base leading-[1.55]">
            外壁塗装（ウレタン）<br />延床25坪・足場代込み・税抜
          </p>
          </div>
        </div>
      </div>

      {/* 3つの入口。電話とLINEは、スマホでは画面下のバーにあるので出さない */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr_1fr] border-t border-paper-3 [&>a]:no-underline [&>a]:px-[var(--gutter)] [&>a]:py-5 lg:[&>a]:py-6">
        <HeroSimLink />
        <a href="tel:029-886-7913" className="hidden lg:block bg-plate text-ink hover:bg-paper-2">
          <span className="block text-sm text-ink-2">平日 9:00〜18:00</span>
          <span className="block mt-1 font-bold text-[1.375rem] leading-snug">電話で相談する</span>
        </a>
        <a href="https://line.me/ti/p/UxXZqXMSWE" target="_blank" rel="nofollow noopener noreferrer" className="hidden lg:block bg-plate text-ink border-l border-paper-3 hover:bg-paper-2">
          <span className="block text-sm text-ink-2">写真を送って相談できます</span>
          <span className="block mt-1 font-bold text-[1.375rem] leading-snug">LINEで相談する</span>
        </a>
      </div>
    </section>
  );
}
