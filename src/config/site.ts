// Quick-edit values. Replace every [PLACEHOLDER] before going live.
// Homepage text: src/features/home/sections/*.tsx. Lists (services, work, blog…): src/content/*.ts
export const site = {
  name: 'DevNear',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.devnear.com',
  description: 'We build websites, mobile apps, AI solutions and custom software that help businesses grow.',
  tagline: 'Your Developers, Always Near',
  email: 'support@devnear.com',
  whatsapp: '+880 1883-043793',
  address: 'Khagan, Ashulia, Savar, Dhaka',
  stats: [
    { value: 500, label: 'Projects delivered' },  // verify
    { value: 98, label: 'Client satisfaction' },  // verify
    { value: 2, label: 'Years of experience' },  // verify
  ],
  placeholdersToReplace: [
    '[PRICE]', '[Client logo]', '[4.9]', '[count]', '[Rating]',
    '[Name]', '[Photo]', '[Project name]', '[DATE]', '[Product screenshot]',
  ],
};

/** wa.me link for the DevNear WhatsApp number, with an optional pre-filled message. */
export const whatsappHref = (text?: string) =>
  `https://wa.me/${site.whatsapp.replace(/\D/g, '')}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
