// Hero "build console" product types. Order = order of the tabs and the auto-tour.
// k must match the 3D layouts/drawings in src/lib/three/hero-console.js.
export type HeroType = {
  k: 'web' | 'app' | 'ai' | 'cloud' | 'iot';
  icon: string;
  label: string;
  title: string;
  text: string;
  stack: string;
  time: string;
  /** Technologies that float around the 3D panels for this type (up to 7). */
  tech: string[];
};

export const HERO_TYPES: HeroType[] = [
  { k: 'web', icon: 'layout', label: 'Web', title: 'Web App', text: 'Fast on any phone, with an owner dashboard.', stack: 'Next.js · Laravel · PWA', time: 'first version · 4–8 weeks', tech: ['Next.js', 'React', 'Laravel', 'Node.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'] },
  { k: 'app', icon: 'phone', label: 'App', title: 'Mobile App', text: 'Android and iOS from one codebase, bKash ready.', stack: 'Flutter · React Native', time: 'first version · 6–10 weeks', tech: ['Flutter', 'React Native', 'Kotlin', 'Swift', 'Firebase', 'Play Store', 'App Store'] },
  { k: 'ai', icon: 'robot', label: 'AI', title: 'AI & Automation', text: 'Answers customers in Bangla or English, 24/7.', stack: 'AI agents · Chatbots · Python', time: 'first version · 3–6 weeks', tech: ['Python', 'LLM APIs', 'LangChain', 'FastAPI', 'TensorFlow', 'Vector DB', 'n8n'] },
  { k: 'cloud', icon: 'cloud', label: 'Cloud', title: 'Cloud & DevOps', text: 'Backups, monitoring and a site that stays up.', stack: 'AWS · Docker · CI/CD', time: 'setup · 2–4 weeks', tech: ['AWS', 'Docker', 'Kubernetes', 'GitHub Actions', 'Nginx', 'Cloudflare', 'Terraform'] },
  { k: 'iot', icon: 'wifi', label: 'IoT', title: 'IoT & Devices', text: 'Live data from sensors, gates and machines.', stack: 'Sensors · MQTT · Dashboards', time: 'first version · 6–12 weeks', tech: ['MQTT', 'ESP32', 'Raspberry Pi', 'Arduino', 'Node-RED', 'InfluxDB', 'Grafana'] },
];

/**
 * Icon shown in each floating technology chip. Icons are simple DevNear glyphs that describe what the
 * technology does (framework, database, phone, cloud…), drawn in src/lib/three/hero-console.js → GLYPHS.
 * A technology not listed here gets the "code" icon.
 */
export type TechIcon =
  | 'code' | 'bolt' | 'component' | 'server' | 'db' | 'palette' | 'phone' | 'store' | 'flame'
  | 'brain' | 'link' | 'flow' | 'terminal' | 'cloud' | 'box' | 'nodes' | 'gear' | 'layers'
  | 'signal' | 'chip' | 'chart' | 'shield';

export const TECH_ICON: Record<string, TechIcon> = {
  'Next.js': 'bolt', React: 'component', Laravel: 'server', 'Node.js': 'server', TypeScript: 'code', 'Tailwind CSS': 'palette', PostgreSQL: 'db',
  Flutter: 'phone', 'React Native': 'phone', Kotlin: 'code', Swift: 'code', Firebase: 'flame', 'Play Store': 'store', 'App Store': 'store',
  Python: 'terminal', 'LLM APIs': 'brain', LangChain: 'link', FastAPI: 'bolt', TensorFlow: 'brain', 'Vector DB': 'db', n8n: 'flow',
  AWS: 'cloud', Docker: 'box', Kubernetes: 'nodes', 'GitHub Actions': 'gear', Nginx: 'server', Cloudflare: 'shield', Terraform: 'layers',
  MQTT: 'signal', ESP32: 'chip', 'Raspberry Pi': 'chip', Arduino: 'chip', 'Node-RED': 'flow', InfluxDB: 'db', Grafana: 'chart',
};

/** Seconds each type stays on screen during the auto-tour. */
export const HERO_AUTO_MS = 5200;
/** After a visitor picks a type, the auto-tour waits this long before starting again. */
export const HERO_IDLE_RESUME_MS = 15000;
