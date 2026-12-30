// ペンキの飛び散り。置く場所は「塗り終わりの周り」と「余白」だけで、文字の上には重ねない（design.md の Paint）。
// 色は currentColor。位置・幅・向きは className で渡す。素材は scripts/make_paint.py が作る。
// クラス名は省略せずに書く（組み立てると Tailwind が未使用と見なして CSS を消す）
const KIND = {
  'spatter-1': 'paint--spatter-1',
  'spatter-2': 'paint--spatter-2',
  'spatter-3': 'paint--spatter-3',
  fling: 'paint--fling',
  'throw-1': 'paint--throw-1',
  'throw-2': 'paint--throw-2',
  burst: 'paint--burst',
};

export function Paint({ kind, className = '' }: { kind: keyof typeof KIND; className?: string }) {
  return <span aria-hidden="true" className={`paint ${KIND[kind]} ${className}`} />;
}
