// 電話勧誘お断りの文。電話番号を載せている場所の近くに、同じ文を置く。
// small：ボタンのそばなど狭い場所用。onInk：フッターの紺地用（文字色は親に合わせる）。
const LAW = 'https://laws.e-gov.go.jp/law/351AC0000000057';

export function NoSolicitation({ className = '', small = false, onInk = false }: { className?: string; small?: boolean; onInk?: boolean }) {
  return (
    <div className={`${small ? 'text-xs' : 'text-sm'} ${onInk ? '' : 'text-ink-2'} leading-relaxed ${className}`}>
      <p>※電話勧誘はお断りしています。</p>
      <p>弊社では電話勧誘による契約は締結いたしません。</p>
      <p>
        <a href={LAW} target="_blank" rel="noopener noreferrer" className={onInk ? 'underline underline-offset-4' : 'link'}>特定商取引に関する法律 第17条</a>
        により再勧誘は禁止されています。
      </p>
    </div>
  );
}
