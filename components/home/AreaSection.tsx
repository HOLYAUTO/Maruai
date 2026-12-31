import { Paint } from '@/components/site/Paint';
import AreaMap from "./AreaMap";

// 施工エリア：説明と、茨城県南部の地図
export default function AreaSection() {
  return (
      <section id="area" className="relative overflow-x-clip bg-paper py-[var(--section-gap)]">
        <Paint kind="throw-1" className="hidden lg:block text-accent w-[42vw] max-w-[700px] left-0 bottom-[8px]" />
        <div className="container relative grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-10 items-start">
          <div className="lg:col-span-5">
            <h2>阿見町から60分以内で伺います</h2>
            <p className="mt-6 text-base text-ink-2">
              ご相談や心配ごとにすぐ駆けつけられるよう、伺う地域を絞っています。近くなので、工事のあとも呼んでいただければ伺えます。
            </p>
            <p className="mt-4 label">※親族の方、お知り合いの方が県外の場合はご相談ください。</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <AreaMap />
          </div>
        </div>
      </section>
  );
}
