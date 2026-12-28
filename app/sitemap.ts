import type { MetadataRoute } from 'next';
import { getCities, getPostSlugs, getAllWorkIds } from '@/lib/content';
import { SITE } from '@/lib/seo';
import { SERVICE_LIST } from '@/lib/services';

// 市町・事例・コラムの追加を1時間ごとに取り込む（ないとビルド時の内容で固定される）
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = ['', '/services', '/works', '/price', '/voice', '/company', '/faq', '/contact', '/blog', '/privacy'];

  const [cities, postSlugs, workIds] = await Promise.all([
    getCities().catch(() => []),
    getPostSlugs().catch(() => []),
    getAllWorkIds().catch(() => []),
  ]);

  return [
    ...staticPaths.map((p) => ({
      url: `${SITE}${p}`,
      changeFrequency: 'monthly' as const,
      priority: p === '' ? 1 : 0.8,
    })),
    ...SERVICE_LIST.map((s) => ({ url: `${SITE}/services/${s.slug}`, priority: 0.7 })),
    ...cities.flatMap((c) => [
      { url: `${SITE}/gaiheki-tosou/${c.slug}`, priority: 0.8 },
      { url: `${SITE}/yane-tosou/${c.slug}`, priority: 0.6 },
    ]),
    ...workIds.map((id) => ({ url: `${SITE}/works/${id}`, priority: 0.6 })),
    ...postSlugs.map((s) => ({ url: `${SITE}/blog/${s}`, priority: 0.5 })),
  ];
}
