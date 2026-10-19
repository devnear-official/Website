// Blog / insights — used by the homepage (section 16) and /insights, /insights/[slug].
import type { Article } from './types';

export const ARTICLES: Article[] = [
  { slug: 'website-or-app', tag: 'Guide', tone: 'gold', title: 'Website or app: which one does your business actually need?', read: '6 min read' },
  { slug: 'read-a-software-quote', tag: 'Checklist', tone: 'grass', title: 'How to read a software quote before you sign', read: '5 min read' },
  { slug: 'who-owns-domain-hosting-code', tag: 'Ownership', tone: 'clay', title: 'Who should own your domain, hosting and code?', read: '4 min read' },
];

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);
