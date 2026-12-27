'use client';

// 料金シミュレーションへ、なめらかに移動するリンク
export function HeroSimLink() {
  return (
    <a
      href="#simulation"
      onClick={(e) => {
        e.preventDefault();
        document.querySelector('#simulation')?.scrollIntoView({ behavior: 'smooth' });
      }}
      className="block lg:!pl-[calc((100vw-1024px)/2+64px)] xl:!pl-[calc((100vw-1280px)/2+64px)] 2xl:!pl-[calc((100vw-1536px)/2+64px)] bg-ink text-plate-ink hover:bg-accent"
    >
      <span className="block text-sm opacity-85">坪数と塗料を選ぶと、概算が出ます</span>
      <span className="block mt-1 font-bold text-[1.375rem] leading-snug">料金の目安を調べる</span>
    </a>
  );
}
