// Trust & Proof data — the client rail, testimonial carousel and four trust cards all read from here.
//
// HONESTY RULES (please keep them):
// - `verified: false` testimonials are shown with an "Example" label. Set `verified: true` only for a quote
//   the client has actually given and agreed to publish.
// - Add `rating` + `source` only when you can link to the real review (Google, Facebook, Clutch…).
// - Add `logo` only for logos you have permission to use (put files in /public/images/clients/).
// - A client without testimonials is fine: selecting it shows its project instead of a quote.

export type TrustTestimonial = {
  id: string; // stable id, never reuse
  quote: string;
  reviewer: string;
  role?: string;
  project?: string;
  verified: boolean;
  rating?: number; // 1–5, only with a real source
  source?: { label: string; url: string };
  evidenceUrl?: string; // e.g. a case study page
};

export type TrustClient = {
  id: string; // stable id, never reuse
  name: string;
  logo?: string; // path under /public, e.g. '/images/clients/shopease.svg'
  website?: string;
  industry?: string;
  /** Shown when the client has no testimonial yet. */
  summary?: string;
  caseStudyUrl?: string;
  testimonials: TrustTestimonial[];
};

export const TRUST_CLIENTS: TrustClient[] = [
  {
    id: 'sikkhapro',
    name: 'SikkhaPro',
    industry: 'Education',
    caseStudyUrl: '/work/sikkhapro',
    testimonials: [
      {
        id: 'sikkhapro-rafi',
        quote: 'DevNear made the whole process so easy. I didn’t have to understand technical stuff, and still got exactly what I needed!',
        reviewer: 'Rafi Ahmed',
        role: 'Founder',
        project: 'Tutor marketplace platform',
        verified: false,
        evidenceUrl: '/work/sikkhapro',
      },
    ],
  },
  {
    id: 'shopease',
    name: 'ShopEase',
    industry: 'E-commerce',
    caseStudyUrl: '/work/shopease',
    testimonials: [
      {
        id: 'shopease-nusrat',
        quote: 'Their team is professional, responsive and genuinely cares. We felt supported every step of the way.',
        reviewer: 'Nusrat Jahan',
        role: 'CEO',
        project: 'E-commerce platform',
        verified: false,
        evidenceUrl: '/work/shopease',
      },
    ],
  },
  {
    id: 'mediguard',
    name: 'Mediguard',
    industry: 'Healthcare',
    summary: 'Healthcare management system: patient records and appointment booking in one place.',
    caseStudyUrl: '/work/mediguard',
    testimonials: [],
  },
];

/** Every testimonial in carousel order, with its client attached. */
export const TRUST_SLIDES = TRUST_CLIENTS.flatMap((c) => c.testimonials.map((t) => ({ ...t, clientId: c.id })));
export type TrustSlide = (typeof TRUST_SLIDES)[number];

/** The four trust cards (flower). `href` must point at content that exists. */
export const TRUST_CARDS = [
  { id: 'work', icon: 'checksq', title: 'Verified Work', text: 'Real projects you can open and check for yourself.', cta: 'See our work', href: '#work' },
  { id: 'ownership', icon: 'shield', title: 'Clear Ownership', text: 'Code, domain and accounts set up in your name.', cta: 'How handover works', href: '#launch' },
  { id: 'process', icon: 'route', title: 'Transparent Process', text: 'Written scope, weekly updates, sign-off at each milestone.', cta: 'See the process', href: '#how' },
  { id: 'feedback', icon: 'chat', title: 'Client Feedback', text: 'What clients say about working with us, in their words.', cta: 'Client stories', href: '#reviews' },
] as const;

/** Seconds between testimonials when nobody is interacting. */
export const TRUST_AUTOPLAY_MS = 8000;
