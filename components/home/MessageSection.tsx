// 代表からの手紙：項目に分けず、ひと続きの文章として読ませる。生成された顔写真や挿絵は使わない。
export default function MessageSection() {
  return (
    <section id="message" className="bg-paper-2 py-[var(--section-gap)]">
      <div className="container grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-8">
        <h2 className="lg:col-span-4">代表の小林力也です</h2>
        <div className="lg:col-span-7 lg:col-start-6 space-y-7 text-[1.0625rem] leading-[2] text-ink [word-break:auto-phrase] [&>p]:max-w-[36em]">
          <p className="text-title font-bold leading-relaxed">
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
    </section>
  );
}
