// Shared content types. Content lives in plain TS files today; swap them for a CMS later
// without touching the components (keep the same shapes).
import type { Tone } from '@/components/ui/tones';

export type Service = { slug: string; icon: string; tone: Tone; title: string; text: string; tags: string[]; cta: string };
export type CaseStudy = { slug: string; name: string; kind: string; industry: string; tone: Tone; icon: string; summary: string; metrics: [string, string][] };
export type Audience = { slug: string; icon: string; tone: Tone; title: string; text: string };
export type Industry = { slug: string; icon: string; title: string };
export type Article = { slug: string; tag: string; tone: Tone; title: string; read: string };
export type Faq = { q: string; a: string };
