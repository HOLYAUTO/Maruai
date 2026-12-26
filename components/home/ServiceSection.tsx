// できる工事：外壁塗装を大きく、ほかの3つは写真つきの一覧で並べる
const main = {
  title: "外壁塗装",
  href: "/services/gaiheki-tosou",
  image: "/images/stock/roller-wall.jpg",
  alt: "ローラーで外壁を塗っているところ",
  desc: "下塗り・中塗り・上塗りの3回塗りを基本に、雨風や紫外線から外壁を守る塗膜を回復させます。保証は最長10年です。",
};

const others = [
  {
    title: "屋根塗装",
    href: "/services/yane-tosou",
    image: "/images/stock/roof-tiles-sealing.jpg",
    alt: "瓦屋根の上で補修材を充てんしているところ",
    desc: "一年中、紫外線と雨風をいちばん受けるのが屋根です。外壁と一緒に塗れば、足場代が一度で済みます。遮熱塗料も選べます。",
  },
  {
    title: "コーキング",
    href: "/services/caulking",
    image: "/images/stock/caulking-gun.jpg",
    alt: "コーキングガンからシーリング材を出しているところ",
    desc: "外壁の目地やサッシまわりのゴム材を打ち替え・増し打ちして、雨水の入り口をふさぎます。傷んだところだけの補修もできます。",
  },
  {
    title: "防水工事",
    href: "/services/bousui",
    image: "/images/stock/roof-waterproofing.jpg",
    alt: "陸屋根に防水シートを張り終えたところ",
    desc: "ベランダ・屋上・バルコニーの防水層を再生します。FRP防水・ウレタン防水に対応。雨漏りが起きる前の予防が肝心です。",
  },
];

export default function ServiceSection() {
  return (
    <section id="service" className="bg-paper pb-[var(--section-gap)]">
      <div className="container">
        <h2>頼める工事</h2>
        <p className="lead mt-4">どの工事も自社の職人が施工します。下請けには出しません。</p>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-10">
          <a href={main.href} className="group lg:col-span-6 no-underline text-ink">
            <div className="aspect-[4/3]" data-slot="service-main" data-alt={main.alt}>
              <img src={main.image} alt={main.alt} loading="lazy" />
            </div>
            <h3 className="mt-5 text-[1.5rem] group-hover:text-accent group-hover:underline">{main.title}</h3>
            <p className="mt-3 text-base leading-[1.95] text-ink-2">{main.desc}</p>
          </a>

          <ul className="lg:col-span-6 border-t border-paper-3 lg:border-t-0">
            {others.map((s) => (
              <li key={s.title} className="border-b border-paper-3 py-8 lg:first:pt-0">
                <a href={s.href} className="group grid grid-cols-[104px_1fr] sm:grid-cols-[176px_1fr] gap-x-5 sm:gap-x-6 no-underline text-ink">
                  <div className="aspect-square sm:aspect-[4/3] self-start" data-slot="service" data-alt={s.alt}>
                    <img src={s.image} alt={s.alt} loading="lazy" />
                  </div>
                  <div>
                    <h3 className="text-[1.125rem] group-hover:text-accent group-hover:underline">{s.title}</h3>
                    <p className="mt-1.5 text-[0.9375rem] leading-[1.85] text-ink-2">{s.desc}</p>
                  </div>
                </a>
              </li>
            ))}
            <li className="pt-4 label">写真はすべてイメージです。</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
