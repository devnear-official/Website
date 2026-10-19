// Who we build for — used by the homepage (section 13) and /solutions, /industries/[slug].
import type { Audience, Industry } from './types';

export const AUDIENCES: Audience[] = [
  { slug: 'startups', icon: 'rocket', tone: 'gold', title: 'Startups', text: 'A focused first version in weeks, ready to show users and investors.' },
  { slug: 'small-businesses', icon: 'store', tone: 'grass', title: 'Small Businesses', text: 'Go digital without hiring an IT team: orders, stock, fees, bookings.' },
  { slug: 'e-commerce', icon: 'cart', tone: 'clay', title: 'E-commerce', text: 'Sell online with bKash, Nagad and courier tracking built in.' },
  { slug: 'organizations', icon: 'building', tone: 'ink', title: 'Organizations', text: 'Secure systems with roles, approvals and reports for teams and NGOs.' },
];

export const INDUSTRIES: Industry[] = [
  { slug: 'education', icon: 'cap', title: 'Education' },
  { slug: 'healthcare', icon: 'heart', title: 'Healthcare' },
  { slug: 'e-commerce', icon: 'cart', title: 'E-commerce' },
  { slug: 'fintech', icon: 'bank', title: 'Fintech' },
  { slug: 'logistics', icon: 'truck', title: 'Logistics' },
  { slug: 'real-estate', icon: 'home', title: 'Real estate' },
  { slug: 'ngo', icon: 'globe', title: 'NGO & development' },
];

export const getAudience = (slug: string) => AUDIENCES.find((a) => a.slug === slug);
export const getIndustry = (slug: string) => INDUSTRIES.find((i) => i.slug === slug);
