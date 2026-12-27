import Link from "next/link";

// できる工事：お品書きのように、名前・ひとこと・値段を太い線で並べる。
// 屋根の「＋20%」は料金シミュレーションの割増率と同じ（変えるときは両方）
const services = [
  { title: "外壁塗装", href: "/services/gaiheki-tosou", desc: "下塗り・中塗り・上塗りの3回塗り。保証は最長10年です。", price: "65万円〜" },
  { title: "屋根塗装", href: "/services/yane-tosou", desc: "外壁と一緒に塗れば、足場代が一度で済みます。遮熱塗料も選べます。", price: "外壁に＋20%" },
  { title: "コーキング", href: "/services/caulking", desc: "目地やサッシまわりのゴムを打ち替えます。傷んだところだけでもできます。", price: "要見積もり" },
  { title: "防水工事", href: "/services/bousui", desc: "ベランダ・屋上・バルコニー。雨漏りが起きる前に。", price: "要見積もり" },
];

export default function ServiceSection() {
  return (
    <section id="service" className="bg-paper py-[var(--section-gap)]">
      <div className="container grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-8 items-start">
        <h2 className="lg:col-span-4 text-[clamp(1.875rem,2.8vw,2.75rem)] leading-[1.35]">
          塗る。<br />埋める。<br />防ぐ。
          <span className="visually-hidden">丸愛装業にできる工事</span>
        </h2>
        <ul className="lg:col-span-8 border-b-bar border-ink">
          {services.map((s) => (
            <li key={s.title} className="border-t-bar border-ink">
              <Link href={s.href} className="group grid grid-cols-[1fr_auto] md:grid-cols-[13rem_1fr_auto] items-baseline gap-x-6 gap-y-1 py-5 md:px-3 no-underline text-ink hover:bg-paper-2">
                <h3 className="text-[1.625rem] md:text-[1.875rem]">{s.title}</h3>
                <p className="col-span-2 row-start-2 md:col-span-1 md:row-start-auto text-base">{s.desc}</p>
                <p className="col-start-2 row-start-1 md:col-start-auto md:row-start-auto font-bold text-[1.0625rem] md:text-[1.25rem] text-right whitespace-nowrap">{s.price}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
