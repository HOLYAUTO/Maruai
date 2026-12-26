// 対応エリアの市町村名。地図・会社概要・サービス詳細・構造化データで共通に使う（増減はここだけ直す）。
// 表記は lib/ibarakiMap.ts の市町村名に合わせる。
export const HQ_AREA = '阿見町';
export const MAIN_AREAS = [
  '牛久市', '土浦市', 'つくば市', '取手市', '龍ケ崎市',
  'かすみがうら市', '稲敷市', '美浦村', '河内町', '利根町',
];
export const SERVICE_AREAS = [HQ_AREA, ...MAIN_AREAS];
