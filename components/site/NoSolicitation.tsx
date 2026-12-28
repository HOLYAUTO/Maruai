// 電話勧誘お断りの文。会社概要とお問い合わせで同じ文を使う。
const LAW = 'https://laws.e-gov.go.jp/law/351AC0000000057';

export function NoSolicitation({ className = '' }: { className?: string }) {
  return (
    <div className={`text-sm text-ink-2 leading-relaxed ${className}`}>
      <p>※電話勧誘はお断りしています。</p>
      <p>弊社では電話勧誘による契約は締結いたしません。</p>
      <p>
        <a href={LAW} target="_blank" rel="noopener noreferrer" className="link">特定商取引に関する法律 第17条</a>
        により再勧誘は禁止されています。
      </p>
    </div>
  );
}
