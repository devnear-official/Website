// Team members shown in Team & philosophy. Photos: public/images/team/<photo>.jpg
// `about` and `skills` are starter text based on each role: edit them to match each person.
export type Member = { name: string; role: string; tag: string; photo: string; about: string; skills: string[] };

export const TEAM: Member[] = [
  {
    name: 'Muhaiminul Islam', role: 'Team Lead', tag: 'team_lead', photo: 'muhaiminul-islam',
    about: 'Leads every project end to end. Your main contact from the first call to long after launch.',
    skills: ['Project planning', 'Product thinking', 'Client communication', 'Delivery'],
  },
  {
    name: 'Md Sarowar Hossain', role: 'UI/UX Designer', tag: 'ui_ux', photo: 'sarowar-hossain',
    about: 'Turns your idea into clear, simple screens that people enjoy using.',
    skills: ['UI design', 'UX research', 'Prototyping', 'Design systems'],
  },
  {
    name: 'Md Mozammel Hosen Shihab', role: 'QA & Support', tag: 'qa_support', photo: 'shihab',
    about: 'Tests everything before you see it, and stays close when you need help.',
    skills: ['QA testing', 'Bug tracking', 'Release checks', 'Customer support'],
  },
  {
    name: 'Md Ahad Mia', role: 'Developer', tag: 'developer', photo: 'ahad-mia',
    about: 'Builds fast, reliable products that work well on any phone or screen.',
    skills: ['Next.js', 'React', 'TypeScript', 'APIs'],
  },
  {
    name: 'Nizamuddin', role: 'Developer', tag: 'developer', photo: 'nizamuddin',
    about: 'Turns designs into clean, dependable code and keeps it running smoothly.',
    skills: ['Web apps', 'Mobile apps', 'Databases', 'Performance'],
  },
];
