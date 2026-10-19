// What the 5-question planner and contact form send to the API.
export type Inquiry = {
  idea: string;
  users: string[];
  where: 'web' | 'android' | 'both' | 'unsure';
  feats: string[];
  when: 'fast' | 'normal' | 'flex';
  name?: string;
  phone?: string;
  email?: string;
};

export type ContactMessage = { name: string; email?: string; phone?: string; message: string };
