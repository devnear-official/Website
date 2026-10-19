import type { MetadataRoute } from 'next';
import { site } from '@/config/site';
import { ROUTES } from '@/config/routes';
import { SERVICES } from '@/content/services';
import { CASE_STUDIES } from '@/content/work';
import { ARTICLES } from '@/content/insights';
import { AUDIENCES, INDUSTRIES } from '@/content/industries';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ROUTES.home,
    ROUTES.services,
    ROUTES.solutions,
    ROUTES.industries,
    ROUTES.work,
    ROUTES.insights,
    ROUTES.pricing,
    ROUTES.tools,
    ROUTES.contact,
    ROUTES.startProject,
    ...Object.values(ROUTES.company),
    ...Object.values(ROUTES.legal),
    ...SERVICES.map((s) => `/services/${s.slug}`),
    ...AUDIENCES.map((a) => `/solutions/${a.slug}`),
    ...INDUSTRIES.map((i) => `/industries/${i.slug}`),
    ...CASE_STUDIES.map((c) => `/work/${c.slug}`),
    ...ARTICLES.map((a) => `/insights/${a.slug}`),
  ];
  return paths.map((p) => ({ url: new URL(p, site.url).toString(), changeFrequency: 'monthly', priority: p === '/' ? 1 : 0.7 }));
}
