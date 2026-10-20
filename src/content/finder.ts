// Problem → Solution (section #finder): problems, the solution we'd build for each, the
// "Do I need an app?" advisor and the free tools. Used by features/home/components/finder/*.
// `plan` pre-fills the 5-question planner (#start) — keys match FEATS/WHERE in scripts/home.js.

export type SceneRow = readonly [label: string, value: string, tag: string];
export type Scene = { title: string; rows: readonly SceneRow[] };
export type PlanPrefill = { idea: string; feats: string[]; where: 'web' | 'android' | 'both' | 'unsure' };

export type FinderProblem = {
  id: string;
  title: string;
  /** what we'd build */
  solution: string;
  /** what kind of build it is */
  fit: string;
  features: readonly string[];
  plan: PlanPrefill;
  /** card artwork: a small "today" screen and the same screen after DevNear */
  tone: string;
  before: Scene;
  after: Scene;
};

export const FINDER_PROBLEMS: readonly FinderProblem[] = [
  {
    id: 'fees', title: 'Fees and payments are tracked on paper',
    solution: 'Fee & payment system', fit: 'Web app + SMS',
    features: ['bKash and Nagad fee collection', 'Automatic receipts', 'Due reminders by SMS', 'Monthly collection report'],
    plan: { idea: 'Fee collection and receipts for my business', feats: ['login', 'admin', 'payment', 'sms', 'reports'], where: 'web' },
    tone: 'linear-gradient(150deg,#2D5039 0%,#15241B 100%)',
    before: { title: 'Fee khata · paper', rows: [['Class 8 · Rafi', '৳1,500', 'paid?'], ['Class 9 · Nusrat', '৳1,500', 'due?'], ['Class 10 · Tanim', '৳1,800', 'page lost']] },
    after: { title: 'Fee dashboard', rows: [['Rafi', '৳1,500', 'bKash ✓'], ['Nusrat', '৳1,500', 'SMS sent'], ['Tanim', '৳1,800', 'Receipt ✓']] },
  },
  {
    id: 'orders', title: 'Orders come on Facebook and get lost',
    solution: 'Order management & online store', fit: 'Website + admin',
    features: ['One inbox for Facebook and web orders', 'bKash checkout', 'Courier booking and tracking', 'Stock that updates itself'],
    plan: { idea: 'Online orders and delivery for my shop', feats: ['login', 'admin', 'payment', 'delivery', 'reports'], where: 'web' },
    tone: 'linear-gradient(150deg,#56411D 0%,#21190D 100%)',
    before: { title: 'Page inbox', rows: [['Is this available?', '9:12', 'unread'], ['Price koto?', '9:40', 'unread'], ['Order dilam', '10:05', 'missed']] },
    after: { title: 'Orders', rows: [['#1042 · Saree', '৳2,400', 'Paid'], ['#1043 · Kurti', '৳1,150', 'Courier'], ['#1044 · Shoes', '৳3,200', 'Packed']] },
  },
  {
    id: 'booking', title: 'Customers keep calling for appointments',
    solution: 'Online booking system', fit: 'Website / PWA',
    features: ['Booking calendar', 'SMS reminders before visits', 'Staff schedules', 'No-show tracking'],
    plan: { idea: 'Online appointment booking with SMS reminders', feats: ['login', 'admin', 'booking', 'sms'], where: 'web' },
    tone: 'linear-gradient(150deg,#4C2C26 0%,#1F1412 100%)',
    before: { title: 'Call log', rows: [['Missed call', '10:02', '3×'], ['Missed call', '11:15', '2×'], ['Line busy', '12:40', 'lost']] },
    after: { title: 'Bookings today', rows: [['Mitu R.', '10:30', 'Reminded'], ['Arif H.', '11:00', 'Booked'], ['Sadia K.', '12:15', 'Booked']] },
  },
  {
    id: 'stock', title: 'Stock and sales live in Excel',
    solution: 'POS & inventory', fit: 'Web app',
    features: ['POS billing', 'Low-stock alerts', 'Branch-wise sales reports', 'Supplier list'],
    plan: { idea: 'Stock and sales management for my shop', feats: ['login', 'admin', 'reports'], where: 'web' },
    tone: 'linear-gradient(150deg,#22394C 0%,#101A23 100%)',
    before: { title: 'stock_final_v3.xlsx', rows: [['Rice 25kg', '#REF!', '?'], ['Oil 5L', '12', 'old'], ['Sugar 1kg', '—', 'unknown']] },
    after: { title: 'Inventory', rows: [['Rice 25kg', '42', 'OK'], ['Oil 5L', '4', 'Low alert'], ['Sugar 1kg', '60', 'OK']] },
  },
  {
    id: 'repeat', title: 'My team repeats the same work every day',
    solution: 'AI & workflow automation', fit: 'Add-on to your tools',
    features: ['Chatbot for common questions', 'Automatic daily reports', 'Reminders that send themselves', 'Smart alerts for problems'],
    plan: { idea: 'Automate repetitive work with AI', feats: ['login', 'admin', 'ai', 'reports'], where: 'unsure' },
    tone: 'linear-gradient(150deg,#3A2F4E 0%,#171320 100%)',
    before: { title: 'Every day, by hand', rows: [['Copy orders to sheet', '45m', 'daily'], ['Send reminders', '30m', 'daily'], ['Make the report', '1h', 'daily']] },
    after: { title: 'Automated', rows: [['Orders → sheet', 'auto', '✓'], ['Reminders', 'auto', '✓'], ['Daily report', '8 PM', '✓']] },
  },
  {
    id: 'idea', title: 'I have an app idea but don’t know where to start',
    solution: 'MVP plan for your idea', fit: 'Start small, then grow',
    features: ['Requirement interview', 'Clickable prototype', 'Focused first version', 'Launch with real users'],
    plan: { idea: 'A new app idea I want to test', feats: ['login', 'admin'], where: 'unsure' },
    tone: 'linear-gradient(150deg,#4E4520 0%,#1F1B0C 100%)',
    before: { title: 'Notes app', rows: [['App idea!!', '', '?'], ['Which features?', '', '?'], ['Budget?', '', '?']] },
    after: { title: 'MVP plan', rows: [['Interview', 'wk 1', '✓'], ['Prototype', 'wk 2', '✓'], ['First version', 'wk 6', '→']] },
  },
];

/** "Do I actually need an app?" — each situation points at one of FINDER_TECH. */
export const FINDER_SITUATIONS = [
  { label: 'Customers mostly use a browser', pick: 'web' },
  { label: 'Daily use on phone', pick: 'app' },
  { label: 'Push notifications needed', pick: 'app' },
  { label: 'Camera or location needed', pick: 'app' },
  { label: 'Not sure', pick: 'web' },
] as const;

export const FINDER_TECH = [
  { id: 'web', name: 'Website / PWA', when: 'Mostly browser use', points: ['Faster to build', 'Lower cost', 'Works on all devices'] },
  { id: 'app', name: 'Mobile App', when: 'Daily phone use, alerts', points: ['Native feel', 'Push notifications', 'Camera & location'] },
] as const;

export type FinderTool = { id: string; icon: string; tone: 'gold' | 'grass' | 'ink' | 'clay'; title: string; text: string; href: string };
export const FINDER_TOOLS: readonly FinderTool[] = [
  { id: 'interview', icon: 'robot', tone: 'gold', title: 'AI Requirement Interview', text: 'Uncover hidden needs with smart questions.', href: '#features' },
  { id: 'advisor', icon: 'target', tone: 'grass', title: 'Solution Advisor', text: 'Find the right tech for your goals. Built into the blueprint.', href: '#f05' },
  { id: 'cost', icon: 'clock', tone: 'gold', title: 'Cost & Timeline Explorer', text: 'Get an estimated budget and timeline.', href: '#f03' },
  { id: 'decoder', icon: 'doc', tone: 'ink', title: 'Proposal Decoder', text: 'Understand any proposal before you pay.', href: '#f04' },
  { id: 'change', icon: 'refresh', tone: 'clay', title: 'Change Impact Simulator', text: 'See the effect of changes on cost and time.', href: '#f06' },
];

/** Order of cards on the wall: problems and tools interleaved, then split into columns. */
export const FINDER_WALL: readonly string[] = [
  'p:fees', 'p:orders', 'p:booking',
  't:interview', 't:advisor', 't:cost',
  'p:stock', 'p:repeat', 'p:idea',
  't:decoder', 't:change',
];

/** Seconds for one full loop of a wall column (each column gets its own speed and direction). */
export const FINDER_DRIFT_S = [72, 84, 64] as const;
