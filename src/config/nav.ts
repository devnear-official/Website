// Navigation: navbar mega menus, footer columns and social links.
// Links that start with "/#" jump to a homepage section; plain paths go to inner pages.
// item = [label, href, optional tag]

export type NavItem = [string, string, string?];
export type NavGroup = { ic: string; t: string; s: string; items: NavItem[] };
export type NavMenu = { key: string; label: string; title: string; desc: string; cmd: string[]; run: string; runHref: string; groups: NavGroup[] };

export const NAV_MENUS: NavMenu[] = [
  {
    "key": "start",
    "label": "start",
    "title": "Start a Project",
    "desc": "Five plain questions, an instant price range, then a real person. No technical words needed.",
    "cmd": [
      "$ devnear plan --idea \"fee system\"",
      "✓ scope ready · 4–7 weeks"
    ],
    "run": "$ start --project",
    "runHref": "/#start",
    "groups": [
      {
        "ic": "rocket",
        "t": "Start Here",
        "s": "./start",
        "items": [
          [
            "5-question project planner",
            "/#start",
            "2 min"
          ],
          [
            "Book a free 30-min call",
            "/#start"
          ],
          [
            "Chat on WhatsApp",
            "/#start"
          ]
        ]
      },
      {
        "ic": "target",
        "t": "Plan Before You Pay",
        "s": "./plan",
        "items": [
          [
            "Problem → Solution finder",
            "/#finder"
          ],
          [
            "Cost & timeline explorer",
            "/#f03"
          ],
          [
            "Scope preview",
            "/#scope"
          ]
        ]
      },
      {
        "ic": "doc",
        "t": "Got a Quote Already?",
        "s": "./decode",
        "items": [
          [
            "Proposal decoder",
            "/#f04",
            "Free"
          ],
          [
            "Requirement risk radar",
            "/#features"
          ],
          [
            "Change impact simulator",
            "/#f06"
          ]
        ]
      },
      {
        "ic": "layers",
        "t": "How We Work",
        "s": "./models",
        "items": [
          [
            "Our process",
            "/#how"
          ],
          [
            "3D project journey",
            "/#journey"
          ],
          [
            "Engagement models",
            "/#pricing"
          ]
        ]
      },
      {
        "ic": "eye",
        "t": "During the Build",
        "s": "./track",
        "items": [
          [
            "Live project dashboard",
            "/#client"
          ],
          [
            "Feedback on screens",
            "/#client"
          ],
          [
            "Approval center",
            "/#client"
          ]
        ]
      },
      {
        "ic": "shield",
        "t": "After Launch",
        "s": "./care",
        "items": [
          [
            "Launch readiness",
            "/#launch"
          ],
          [
            "Living handover",
            "/#launch"
          ],
          [
            "After launch health",
            "/#launch"
          ]
        ]
      }
    ]
  },
  {
    "key": "services",
    "label": "services",
    "title": "DevNear Services",
    "desc": "Websites, apps, AI and business software, built for how people in Bangladesh actually pay and use them.",
    "cmd": [
      "$ devnear services --list",
      "✓ 6 services · 1 team",
      "  next.js · flutter · laravel · ai"
    ],
    "run": "$ start --project",
    "runHref": "/#start",
    "groups": [
      {
        "ic": "layout",
        "t": "Web Development",
        "s": "./web",
        "items": [
          [
            "Business websites",
            "/#services"
          ],
          [
            "Web apps & dashboards",
            "/#services"
          ],
          [
            "Landing pages",
            "/#services"
          ],
          [
            "E-commerce stores",
            "/#services"
          ]
        ]
      },
      {
        "ic": "phone",
        "t": "Mobile Apps",
        "s": "./mobile",
        "items": [
          [
            "Android apps",
            "/#services"
          ],
          [
            "iOS apps",
            "/#services"
          ],
          [
            "Cross-platform (Flutter)",
            "/#services"
          ],
          [
            "App maintenance",
            "/#services"
          ]
        ]
      },
      {
        "ic": "robot",
        "t": "AI & Automation",
        "s": "./ai",
        "items": [
          [
            "AI chatbots",
            "/#ai"
          ],
          [
            "AI agents",
            "/#ai",
            "New"
          ],
          [
            "Workflow automation",
            "/#ai"
          ],
          [
            "Smart analytics",
            "/#ai"
          ]
        ]
      },
      {
        "ic": "building",
        "t": "Business Software",
        "s": "./business",
        "items": [
          [
            "POS systems",
            "/#services"
          ],
          [
            "CRM",
            "/#services"
          ],
          [
            "ERP",
            "/#services"
          ],
          [
            "School & clinic management",
            "/#services"
          ]
        ]
      },
      {
        "ic": "plug",
        "t": "API & Integration",
        "s": "./api",
        "items": [
          [
            "bKash · Nagad · SSLCOMMERZ",
            "/#bd"
          ],
          [
            "SMS & OTP gateways",
            "/#bd"
          ],
          [
            "Courier APIs",
            "/#services"
          ],
          [
            "Third-party integrations",
            "/#services"
          ]
        ]
      },
      {
        "ic": "wrench",
        "t": "Support & Maintenance",
        "s": "./care",
        "items": [
          [
            "Care plans",
            "/#pricing"
          ],
          [
            "Hosting & backups",
            "/#tech"
          ],
          [
            "Bug fixing",
            "/#launch"
          ],
          [
            "Performance tuning",
            "/#tech"
          ]
        ]
      }
    ]
  },
  {
    "key": "solutions",
    "label": "solutions",
    "title": "Solutions",
    "desc": "Start where your business is today. Find the right fit by stage, industry or problem.",
    "cmd": [
      "$ devnear match --stage startup",
      "✓ MVP in weeks"
    ],
    "run": "$ find --solution",
    "runHref": "/#finder",
    "groups": [
      {
        "ic": "rocket",
        "t": "By Business Stage",
        "s": "./stage",
        "items": [
          [
            "Startups & MVPs",
            "/#solutions"
          ],
          [
            "Small businesses",
            "/#solutions"
          ],
          [
            "Growing companies",
            "/#solutions"
          ],
          [
            "Organizations & NGOs",
            "/#solutions"
          ]
        ]
      },
      {
        "ic": "building",
        "t": "By Industry",
        "s": "./industry",
        "items": [
          [
            "Education",
            "/#solutions"
          ],
          [
            "Healthcare",
            "/#solutions"
          ],
          [
            "E-commerce",
            "/#solutions"
          ],
          [
            "Fintech",
            "/#solutions"
          ]
        ]
      },
      {
        "ic": "globe",
        "t": "More Industries",
        "s": "./industry",
        "items": [
          [
            "Logistics",
            "/#solutions"
          ],
          [
            "Real estate",
            "/#solutions"
          ],
          [
            "NGO & development",
            "/#solutions"
          ],
          [
            "Restaurants & food",
            "/#solutions"
          ]
        ]
      },
      {
        "ic": "target",
        "t": "Free Tools",
        "s": "./tools",
        "items": [
          [
            "Problem → Solution finder",
            "/#finder"
          ],
          [
            "AI requirement interview",
            "/#features"
          ],
          [
            "Do I actually need an app?",
            "/#f05"
          ]
        ]
      },
      {
        "ic": "chart",
        "t": "Cost & Scope",
        "s": "./scope",
        "items": [
          [
            "Cost & timeline explorer",
            "/#f03"
          ],
          [
            "Requirement risk radar",
            "/#features"
          ],
          [
            "Scope preview",
            "/#scope"
          ]
        ]
      },
      {
        "ic": "zap",
        "t": "Built for Bangladesh",
        "s": "./bd",
        "items": [
          [
            "Local payments",
            "/#bd"
          ],
          [
            "Bangla + English",
            "/#bd"
          ],
          [
            "Works on slow networks",
            "/#bd"
          ]
        ]
      }
    ]
  },
  {
    "key": "work",
    "label": "work",
    "title": "Our Work",
    "desc": "Real projects with real results. See the problem, what we built and what changed.",
    "cmd": [
      "$ devnear work --featured",
      "✓ 3 case studies"
    ],
    "run": "$ open --projects",
    "runHref": "/#work",
    "groups": [
      {
        "ic": "star",
        "t": "Case Studies",
        "s": "./cases",
        "items": [
          [
            "SikkhaPro · Education",
            "/#work"
          ],
          [
            "ShopEase · E-commerce",
            "/#work"
          ],
          [
            "Mediguard · Healthcare",
            "/#work"
          ],
          [
            "All projects",
            "/#work"
          ]
        ]
      },
      {
        "ic": "layers",
        "t": "By Type",
        "s": "./type",
        "items": [
          [
            "Web apps",
            "/#work"
          ],
          [
            "Mobile apps",
            "/#work"
          ],
          [
            "AI projects",
            "/#work"
          ],
          [
            "Business software",
            "/#work"
          ]
        ]
      },
      {
        "ic": "eye",
        "t": "Live Now",
        "s": "./live",
        "items": [
          [
            "What we’re building now",
            "/#live",
            "Live"
          ],
          [
            "Client dashboard demo",
            "/#client"
          ],
          [
            "Accepting new projects",
            "/#live"
          ]
        ]
      }
    ]
  },
  {
    "key": "blog",
    "label": "blog",
    "title": "Blog",
    "desc": "Plain-language guides for founders and business owners. Learn before you build.",
    "cmd": [
      "$ devnear blog --latest",
      "✓ new guides weekly"
    ],
    "run": "$ read --all",
    "runHref": "/#insights",
    "groups": [
      {
        "ic": "book",
        "t": "Guides",
        "s": "./guides",
        "items": [
          [
            "Website or app: which one?",
            "/#insights"
          ],
          [
            "Planning your first app",
            "/#insights"
          ],
          [
            "Choosing a tech stack",
            "/#insights"
          ]
        ]
      },
      {
        "ic": "checksq",
        "t": "Checklists",
        "s": "./checklists",
        "items": [
          [
            "Reading a software quote",
            "/#insights"
          ],
          [
            "Launch checklist",
            "/#insights"
          ],
          [
            "Handover checklist",
            "/#insights"
          ]
        ]
      },
      {
        "ic": "shield",
        "t": "Ownership & Safety",
        "s": "./ownership",
        "items": [
          [
            "Who should own your domain?",
            "/#insights"
          ],
          [
            "Keeping customer data safe",
            "/#insights"
          ],
          [
            "Backups, explained",
            "/#insights"
          ]
        ]
      }
    ]
  },
  {
    "key": "about",
    "label": "about",
    "title": "About DevNear",
    "desc": "A small team in Dhaka that stays with you, from first idea to long after launch.",
    "cmd": [
      "$ whoami",
      "devnear · your developers, always near"
    ],
    "run": "$ say --hello",
    "runHref": "/#start",
    "groups": [
      {
        "ic": "users",
        "t": "Company",
        "s": "./company",
        "items": [
          [
            "About DevNear",
            "/#why"
          ],
          [
            "Team & philosophy",
            "/#team"
          ],
          [
            "Why DevNear",
            "/#why"
          ],
          [
            "Careers",
            "/#team",
            "Hiring"
          ]
        ]
      },
      {
        "ic": "shield",
        "t": "Trust",
        "s": "./trust",
        "items": [
          [
            "Reviews",
            "/#reviews"
          ],
          [
            "Tech & quality",
            "/#tech"
          ],
          [
            "Ownership promise",
            "/#launch"
          ],
          [
            "FAQ",
            "/#faq"
          ]
        ]
      },
      {
        "ic": "chat",
        "t": "Contact",
        "s": "./contact",
        "items": [
          [
            "support@devnear.com",
            "/#start"
          ],
          [
            "WhatsApp",
            "/#start"
          ],
          [
            "Office in Dhaka",
            "/#start"
          ],
          [
            "Book a free call",
            "/#start"
          ]
        ]
      }
    ]
  }
];

/* ---------- footer ---------- */
export type FooterColumn = { title: string; links: [string, string][] };
export const FOOTER_COLUMNS: FooterColumn[] = [
  { title: 'Company', links: [['About', '/company/about'], ['Work', '/work'], ['Blog', '/insights'], ['Contact', '/contact']] },
  { title: 'Services', links: [['Web Apps', '/services/web-development'], ['Mobile Apps', '/services/mobile-apps'], ['AI & Automation', '/services/ai-automation'], ['Business Software', '/services/business-software']] },
  { title: 'Free tools', links: [['AI Interview', '/#features'], ['Cost Explorer', '/#f03'], ['Proposal Decoder', '/#f04'], ['Solution Advisor', '/#f05']] },
];

/** [label, short text shown in the button, url] — replace "#" with your real profiles. */
export const SOCIAL: [string, string, string][] = [
  ['LinkedIn', 'in', '#'],
  ['GitHub', 'gh', '#'],
  ['Facebook', 'f', '#'],
  ['YouTube', 'yt', '#'],
];
