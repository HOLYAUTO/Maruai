import { Paint } from '@/components/site/Paint';

// 代表からの手紙：項目に分けず、ひと続きの文章として読ませる。生成された顔写真や挿絵は使わない。
export default function MessageSection() {
  return (
    <section id="message" className="rolled-top overflow-x-clip bg-accent text-accent-ink pt-[var(--section-gap-s)] lg:py-[var(--section-gap)]">
      <Paint kind="burst" className="rotate-[75deg] text-plate-ink w-[310px] left-[calc(50%-155px)] bottom-[-50px] lg:w-[min(46vw,680px)] lg:left-[-5%] lg:bottom-auto lg:top-[-2%]" />
      <div className="container relative grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-8">
        <h2 className="lg:col-span-7 lg:col-start-6 text-accent-ink"><span className="inline-block">見積もりに来た人が、</span><br /><span className="inline-block">そのまま塗ります。</span></h2>
        <div className="lg:col-span-7 lg:col-start-6 space-y-7 text-base leading-[2] [word-break:auto-phrase] [&>p]:max-w-[36em]">
          <p className="text-title font-bold leading-[1.8]">
            皆さんは100万円を貯めるのに、どのくらいの時間がかかりますか？
          </p>
          <p>
            今の物価では、3年〜5年かかる方もいます。外壁塗装は、その大切なお金で行う工事です。だからこそ、業者は慎重に選んでください。「面倒だから」と、訪問業者に任せていませんか。払ったお金が、きちんと工事に使われる業者を選んでほしいのです。
          </p>
          <p>
            私は、高い金額を払っても仕事が伴わない現場を、何度も見てきました。「お客様の期待に真っ直ぐ応えたい」と思い、独立しました。
          </p>
          <p>
            見積もりから施工、アフターまで、代表の私が責任を持ちます。小さな会社なので、一件ずつていねいに対応します。
          </p>
          <p>
            このホームページをご覧くださったすべての方が、信頼できる塗装業者と出会えることを願っております。もしご縁がありましたら、丸愛装業にもお気軽にご相談ください。
          </p>
          <p className="text-right">
            株式会社 丸愛装業　代表取締役
            <span className="ml-3 text-title font-bold whitespace-nowrap">小林力也</span>
          </p>
        </div>
      </div>
      <img
        src="/images/maruai/wave.webp"
        alt=""
        width={480}
        height={459}
        loading="lazy"
        className="max-lg:relative max-lg:mx-auto max-lg:mt-10 h-[220px] w-auto lg:absolute lg:bottom-0 lg:left-[max(var(--gutter),calc(50vw-656px))] lg:h-[min(27vw,390px)]"
      />
    </section>
  );
}
