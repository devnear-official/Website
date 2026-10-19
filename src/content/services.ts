// Services — used by the homepage (section 6) and /services, /services/[slug].
import type { Service } from './types';

export const SERVICES: Service[] = [
  { slug: 'web-development', icon: 'layout', tone: 'gold', title: 'Web Development', text: 'Websites, web apps & SaaS that load fast on any phone.', tags: ['Next.js', 'Laravel', 'PWA'], cta: 'Talk about a website' },
  { slug: 'mobile-apps', icon: 'phone', tone: 'grass', title: 'Mobile Apps', text: 'Android, iOS & cross-platform apps your customers keep.', tags: ['Flutter', 'React Native'], cta: 'Talk about an app' },
  { slug: 'ai-automation', icon: 'robot', tone: 'clay', title: 'AI & Automation', text: 'AI agents, chatbots & smart workflows that save hours.', tags: ['AI agents', 'Chatbots', 'Python'], cta: 'See AI ideas' },
  { slug: 'business-software', icon: 'building', tone: 'ink', title: 'Business Software', text: 'POS, CRM, ERP & management systems shaped around your work.', tags: ['POS', 'CRM', 'ERP'], cta: 'Talk about a system' },
  { slug: 'api-integration', icon: 'plug', tone: 'gold', title: 'API & Integration', text: 'Connect your tools & services — bKash, Nagad, SMS, couriers.', tags: ['REST', 'Webhooks', 'SSLCOMMERZ'], cta: 'Connect my tools' },
  { slug: 'support-maintenance', icon: 'wrench', tone: 'grass', title: 'Support & Maintenance', text: 'Keep your digital products running, backed up and up to date.', tags: ['Monitoring', 'Backups', 'Updates'], cta: 'Get a care plan' },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
