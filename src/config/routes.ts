// Every app area in one place. Use these instead of typing paths by hand.
export const ROUTES = {
  home: '/',
  services: '/services',
  solutions: '/solutions',
  industries: '/industries',
  work: '/work',
  insights: '/insights',
  pricing: '/pricing',
  tools: '/tools',
  contact: '/contact',
  startProject: '/start-a-project',
  company: {
    root: '/company',
    about: '/company/about',
    howWeWork: '/company/how-we-work',
    team: '/company/team',
    careers: '/company/careers',
  },
  legal: { privacy: '/legal/privacy', terms: '/legal/terms' },
  auth: { login: '/login', register: '/register', forgot: '/forgot-password' },
  portal: '/portal',
  admin: '/admin',
} as const;

/** Client portal sidebar. [label, path, icon] */
export const PORTAL_NAV: [string, string, string][] = [
  ['Overview', '/portal', 'chart'],
  ['Projects', '/portal/projects', 'layout'],
  ['Requirements', '/portal/requirements', 'doc'],
  ['Updates', '/portal/updates', 'refresh'],
  ['Deliverables', '/portal/deliverables', 'checksq'],
  ['Messages', '/portal/messages', 'chat'],
  ['Notifications', '/portal/notifications', 'bulb'],
  ['Settings', '/portal/settings', 'wrench'],
];

/** Admin sidebar. [label, path, icon] */
export const ADMIN_NAV: [string, string, string][] = [
  ['Dashboard', '/admin', 'chart'],
  ['Inquiries', '/admin/inquiries', 'mail'],
  ['Projects', '/admin/projects', 'layout'],
  ['Change requests', '/admin/requests', 'refresh'],
  ['Deliverables', '/admin/deliverables', 'checksq'],
  ['Clients', '/admin/clients', 'users'],
  ['Team', '/admin/team', 'users'],
  ['Settings', '/admin/settings', 'wrench'],
];
