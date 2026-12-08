import { SITE_URL, LEGAL } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap() {
  return ['/', ...LEGAL.map(([href]) => href)].map((p) => ({ url: SITE_URL + p }));
}
