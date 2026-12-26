/** 順番のある手順の一覧。番号・名前・説明を細い罫で区切って並べる（アイコンは使わない） */
export function StepList({ steps, className = '' }: { steps: { t: string; d: string }[]; className?: string }) {
  return (
    <ol className={`max-w-[52rem] border-t-bar border-ink ${className}`}>
      {steps.map((s, i) => (
        <li key={s.t} className="grid grid-cols-[1.5em_1fr] sm:grid-cols-[1.5em_9em_1fr] items-baseline gap-x-3 py-4 border-b border-paper-3">
          <span className="font-figure text-xl text-accent tabular-nums">{i + 1}</span>
          <span className="font-bold text-ink">{s.t}</span>
          <span className="col-start-2 sm:col-start-3 text-base text-ink-2">{s.d}</span>
        </li>
      ))}
    </ol>
  );
}
