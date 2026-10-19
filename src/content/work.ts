// Case studies — used by the homepage (section 7) and /work, /work/[slug].
import type { CaseStudy } from './types';

export const CASE_STUDIES: CaseStudy[] = [
  { slug: 'sikkhapro', name: 'SikkhaPro', kind: 'Tutor marketplace platform', industry: 'Education', tone: 'gold', icon: 'cap', summary: 'Solved the challenge of finding trusted tutors with streamlined booking and payment.', metrics: [['3x', 'More signups'], ['40%', 'Higher conversion']] },
  { slug: 'shopease', name: 'ShopEase', kind: 'E-commerce platform', industry: 'E-commerce', tone: 'clay', icon: 'cart', summary: 'A scalable store with seamless payment and delivery integration.', metrics: [['2.5x', 'Sales growth'], ['99.9%', 'Uptime']] },
  { slug: 'mediguard', name: 'Mediguard', kind: 'Healthcare management system', industry: 'Healthcare', tone: 'grass', icon: 'heart', summary: 'Digitized patient records and appointment management for better care delivery.', metrics: [['60%', 'Faster booking'], ['4.8/5', 'User rating']] },
];

export const getCaseStudy = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);
