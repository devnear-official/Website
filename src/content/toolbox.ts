// Powerful Tools (section #tools): the tools DevNear builds with, grouped by tab.
// `use` is the one-line headline, `why` the longer reason and `points` where it shows up in a project —
// all three appear in the detail card that opens when a tool is switched on.
// `icon` is a simple-icons export name (see components/toolbox/toolIcons.ts); `glyph` uses our own sprite instead
// for tools whose brand mark isn't in simple-icons. `color` is the brand hex, or 'ink' for black marks (follows dark mode).

export type ToolTab = 'core' | 'web' | 'app' | 'ai' | 'cloud' | 'iot' | 'team';

export const TOOL_TABS: { id: ToolTab; label: string; hint: string }[] = [
  { id: 'core', label: 'Everyday', hint: 'The tools on every DevNear laptop.' },
  { id: 'web', label: 'Web', hint: 'Websites, web apps and dashboards.' },
  { id: 'app', label: 'Mobile app', hint: 'Android and iOS apps.' },
  { id: 'ai', label: 'AI', hint: 'Chatbots, automation and smart features.' },
  { id: 'cloud', label: 'Cloud & DevOps', hint: 'Hosting, deploys and monitoring.' },
  { id: 'iot', label: 'IoT', hint: 'Sensors, devices and connected hardware.' },
  { id: 'team', label: 'Quality & teamwork', hint: 'Design, testing and project tracking.' },
];

export type Tool = {
  id: string;
  name: string;
  icon?: string;
  glyph?: string;
  color: string;
  tabs: ToolTab[];
  /** where it shows up in our work, e.g. "Web · App" */
  for: string;
  use: string;
  /** longer reason, shown in the detail card */
  why: string;
  /** where it shows up in a client project */
  points: string[];
};

export const TOOLS: Tool[] = [
  // everyday — the ten from the reference, plus Figma and Flutter
  { id: 'vscode', name: 'VS Code', glyph: 'code', color: '#007ACC', tabs: ['core'], for: 'Web · App · IoT', use: 'Our daily editor, with shared lint rules so every file reads the same.',
    why: 'Every developer on your project works in the same editor setup: shared formatting, lint rules and extensions. Code written by different people still reads like one person wrote it.',
    points: ['Shared settings in the repo', 'Auto-format on save', 'Debugging for web, app and firmware'] },
  { id: 'github', name: 'GitHub', icon: 'siGithub', color: 'ink', tabs: ['core'], for: 'Every project', use: 'Every line lives here. Pull requests are reviewed before anything ships.',
    why: 'Your code lives in one place with full history. Every change goes through a pull request that another developer reviews before it is merged.',
    points: ['Code review on every change', 'Full history of who changed what', 'Repo can be in your name'] },
  { id: 'intellij', name: 'IntelliJ IDEA', icon: 'siIntellijidea', color: 'ink', tabs: ['core'], for: 'Backend · Android', use: 'For Kotlin and Java backends; smart refactoring catches mistakes early.',
    why: 'For Java and Kotlin backends we want an editor that understands the whole codebase. It finds broken references and makes big refactors safe.',
    points: ['Safe renames across the codebase', 'Built-in database and API tools', 'Fewer bugs from manual edits'] },
  { id: 'docker', name: 'Docker', icon: 'siDocker', color: '#2496ED', tabs: ['core', 'cloud'], for: 'Web · AI · IoT', use: 'Your project runs the same on our laptops, test servers and production.',
    why: 'We package your app with everything it needs to run. The same package runs on a developer laptop, the test server and the live server, so ’it works on my machine’ never happens.',
    points: ['Same setup on every machine', 'Faster, repeatable deploys', 'Easy to move to another host'] },
  { id: 'jenkins', name: 'Jenkins', icon: 'siJenkins', color: '#D24939', tabs: ['core', 'cloud'], for: 'Deploys', use: 'Build pipelines for client setups that already run on Jenkins.',
    why: 'Some clients already run their builds on Jenkins. We plug into it rather than asking you to change your setup.',
    points: ['Automated builds and tests', 'Works with your existing servers', 'Deploy with one click'] },
  { id: 'gitlab', name: 'GitLab', icon: 'siGitlab', color: '#FC6D26', tabs: ['core'], for: 'Self-hosted code', use: 'Private repos and pipelines when a client wants code on their own server.',
    why: 'When a client wants the code on their own server, GitLab gives us repos, reviews and pipelines in one self-hosted package.',
    points: ['Self-hosted, private code', 'Built-in CI/CD pipelines', 'Issue tracking next to code'] },
  { id: 'jira', name: 'Jira', icon: 'siJira', color: '#0052CC', tabs: ['core', 'team'], for: 'Every project', use: 'Sprints and tickets, so you always see what’s being built this week.',
    why: 'You always know what is being built this week. Every task is a ticket you can see, from ’to do’ to ’done’.',
    points: ['Weekly sprints you can follow', 'Clear status on every task', 'Bugs tracked until fixed'] },
  { id: 'sublime', name: 'Sublime Text', icon: 'siSublimetext', color: '#FF9800', tabs: ['core'], for: 'Quick fixes', use: 'A light, fast editor for quick fixes and huge log files.',
    why: 'Sometimes we need to open a huge log file or make a quick fix on a server. Sublime opens instantly and never slows down.',
    points: ['Opens huge files fast', 'Quick edits without a full IDE', 'Powerful search across files'] },
  { id: 'postman', name: 'Postman', icon: 'siPostman', color: '#FF6C37', tabs: ['core', 'team'], for: 'APIs', use: 'We test and document every API so your app talks to it reliably.',
    why: 'Your app and its server talk through an API. We test every endpoint and keep the documentation up to date so nothing breaks silently.',
    points: ['Every API tested', 'Living API documentation', 'Easy hand-over to other teams'] },
  { id: 'selenium', name: 'Selenium', icon: 'siSelenium', color: '#43B02A', tabs: ['core', 'team'], for: 'Web testing', use: 'Automated browser tests click through key flows before each release.',
    why: 'Before each release, robots click through the important parts of your website, like login, checkout and forms, in real browsers.',
    points: ['Automated browser testing', 'Catches broken flows before users', 'Runs on every release'] },
  { id: 'figma', name: 'Figma', icon: 'siFigma', color: '#F24E1E', tabs: ['core', 'team'], for: 'Web · App', use: 'Every screen is designed and approved here before code is written.',
    why: 'You see and approve every screen before we write code. Changes on a design cost minutes; changes after coding cost days.',
    points: ['Clickable prototypes', 'Your feedback on each screen', 'Design system for consistency'] },
  { id: 'flutter', name: 'Flutter', icon: 'siFlutter', color: '#02569B', tabs: ['core', 'app'], for: 'Android · iOS', use: 'One codebase for Android and iOS, so you pay for one app, not two.',
    why: 'One codebase gives you both an Android and an iOS app that look and feel native. You pay for one app and get two.',
    points: ['Android + iOS from one codebase', 'Smooth, native-feeling screens', 'Faster updates on both stores'] },

  // web
  { id: 'nextjs', name: 'Next.js', icon: 'siNextdotjs', color: 'ink', tabs: ['web'], for: 'Websites · Web apps', use: 'Our web framework: fast pages that Google can read and index.',
    why: 'Our main web framework. Pages load fast, Google can read them easily, and the same project can hold your website and your web app.',
    points: ['Fast, SEO-friendly pages', 'Website and app in one project', 'Easy to host and scale'] },
  { id: 'react', name: 'React', icon: 'siReact', color: '#149ECA', tabs: ['web'], for: 'Web apps', use: 'Interactive screens built from reusable parts that are easy to grow.',
    why: 'Interactive screens are built from small, reusable parts. That keeps the interface consistent and makes new features faster to add.',
    points: ['Reusable interface parts', 'Smooth, app-like interactions', 'Huge ecosystem of libraries'] },
  { id: 'typescript', name: 'TypeScript', icon: 'siTypescript', color: '#3178C6', tabs: ['web'], for: 'Web · Backend', use: 'Types catch bugs while we write code, long before your users would.',
    why: 'TypeScript checks our code while we write it, catching many mistakes before they ever reach a test, let alone your users.',
    points: ['Fewer bugs in production', 'Safer changes later', 'Clearer code for new developers'] },
  { id: 'node', name: 'Node.js', icon: 'siNodedotjs', color: '#5FA04E', tabs: ['web'], for: 'APIs · Real-time', use: 'APIs and live updates in the same language as the front end.',
    why: 'APIs, real-time features and background jobs, written in the same language as the front end. One team can work across the whole product.',
    points: ['APIs and real-time updates', 'Same language front and back', 'Lots of ready-made packages'] },
  { id: 'laravel', name: 'Laravel', icon: 'siLaravel', color: '#FF2D20', tabs: ['web'], for: 'Admin panels', use: 'A dependable backend for admin panels, billing and dashboards.',
    why: 'For admin panels, billing systems and dashboards, Laravel gives us a mature, well-tested foundation so we build your features, not plumbing.',
    points: ['Admin panels and dashboards', 'Built-in auth and queues', 'Affordable, common hosting'] },
  { id: 'postgres', name: 'PostgreSQL', icon: 'siPostgresql', color: '#4169E1', tabs: ['web'], for: 'Data', use: 'Our default database. Solid for payments, reports and records.',
    why: 'Our default database for anything important: payments, records and reports. It is reliable, fast and free to use.',
    points: ['Safe for payments and records', 'Powerful reports and search', 'No licence fees'] },

  // mobile app
  { id: 'kotlin', name: 'Kotlin', icon: 'siKotlin', color: '#7F52FF', tabs: ['app'], for: 'Android', use: 'Native Android when an app needs deep device features.',
    why: 'When an Android app needs deep device features or top performance, we write it natively in Kotlin, Google’s preferred language.',
    points: ['Full Android device access', 'Best performance on Android', 'Modern, safe language'] },
  { id: 'swift', name: 'Swift', icon: 'siSwift', color: '#F05138', tabs: ['app'], for: 'iOS', use: 'Native iPhone features like widgets, HealthKit and Apple Pay.',
    why: 'For iPhone features like widgets, Apple Pay or HealthKit, native Swift gives the best experience and App Store approval odds.',
    points: ['Native iOS features', 'Smooth iPhone experience', 'Apple Pay, widgets, HealthKit'] },
  { id: 'androidstudio', name: 'Android Studio', icon: 'siAndroidstudio', color: '#3DDC84', tabs: ['app'], for: 'Android', use: 'Builds, profiles and tests Android apps on many screen sizes.',
    why: 'We build, profile and test Android apps here, checking them on many screen sizes and Android versions before release.',
    points: ['Tested on many devices', 'Performance profiling', 'Play Store release builds'] },
  { id: 'xcode', name: 'Xcode', icon: 'siXcode', color: '#147EFB', tabs: ['app'], for: 'iOS', use: 'Compiles and signs iOS builds for TestFlight and the App Store.',
    why: 'Every iOS build is compiled, tested and signed in Xcode, then sent to TestFlight for your review before it reaches the App Store.',
    points: ['TestFlight builds for review', 'App Store submission', 'Tested on iPhone and iPad'] },
  { id: 'firebase', name: 'Firebase', icon: 'siFirebase', color: '#DD2C00', tabs: ['app'], for: 'App backends', use: 'Phone login, push notifications and quick backends for first versions.',
    why: 'For first versions of apps, Firebase gives us phone login, push notifications and a database quickly, so you launch sooner.',
    points: ['Phone number login', 'Push notifications', 'Fast backend for MVPs'] },

  // AI
  { id: 'python', name: 'Python', icon: 'siPython', color: '#3776AB', tabs: ['ai'], for: 'AI · Automation', use: 'Data scripts, automation and the glue around our AI features.',
    why: 'Python is the language of data and AI. We use it for automation scripts, data processing and the logic around AI features.',
    points: ['Automation scripts', 'Data cleaning and reports', 'Glue for AI features'] },
  { id: 'openai', name: 'OpenAI', icon: 'siOpenai', color: 'ink', tabs: ['ai'], for: 'Chatbots', use: 'Language models behind chatbots and smart replies, tested with guardrails.',
    why: 'Behind chatbots, smart replies and document summaries. We test answers carefully and add guardrails so the AI stays on topic.',
    points: ['Chatbots in Bangla and English', 'Summaries and smart replies', 'Guardrails and testing'] },
  { id: 'langchain', name: 'LangChain', icon: 'siLangchain', color: 'ink', tabs: ['ai'], for: 'AI on your data', use: 'Connects AI models to your own documents and data, safely.',
    why: 'Lets an AI answer questions using your own documents and data, like policies, products and FAQs, instead of guessing.',
    points: ['AI that knows your documents', 'Answers with sources', 'Your data stays controlled'] },
  { id: 'pytorch', name: 'PyTorch', icon: 'siPytorch', color: '#EE4C2C', tabs: ['ai'], for: 'Custom models', use: 'Training and fine-tuning custom models when an API isn’t enough.',
    why: 'When an off-the-shelf AI isn’t enough, for example recognising your products in photos, we train or fine-tune a model with PyTorch.',
    points: ['Custom image or text models', 'Fine-tuning on your data', 'Runs on your own server'] },
  { id: 'huggingface', name: 'Hugging Face', icon: 'siHuggingface', color: '#E8A400', tabs: ['ai'], for: 'Open models', use: 'Open-source models we can run privately on your own server.',
    why: 'Open-source AI models we can run privately on your own server, useful when data must not leave your company.',
    points: ['Private, self-hosted AI', 'No per-message fees', 'Bangla language models'] },
  { id: 'jupyter', name: 'Jupyter', icon: 'siJupyter', color: '#F37626', tabs: ['ai'], for: 'Experiments', use: 'Where we test data and models before they reach your product.',
    why: 'Our lab notebook. We explore your data and test AI models here before anything goes into your product.',
    points: ['Explore your data', 'Test models safely', 'Share results visually'] },

  // cloud & devops
  { id: 'actions', name: 'GitHub Actions', icon: 'siGithubactions', color: '#2088FF', tabs: ['cloud'], for: 'Deploys', use: 'Runs tests and deploys automatically every time code is merged.',
    why: 'Every time code is merged, tests run automatically and, if they pass, the new version deploys. No manual steps, fewer mistakes.',
    points: ['Tests on every change', 'Automatic deploys', 'Clear history of releases'] },
  { id: 'aws', name: 'AWS', icon: 'siAmazonwebservices', color: 'ink', tabs: ['cloud'], for: 'Hosting', use: 'Servers, storage and backups that grow with your traffic.',
    why: 'Servers, file storage and backups that can grow as your traffic grows. We set it up in your name so you own the account.',
    points: ['Scales with your traffic', 'Automatic backups', 'Account in your name'] },
  { id: 'cloudflare', name: 'Cloudflare', icon: 'siCloudflare', color: '#F38020', tabs: ['cloud'], for: 'Speed · Security', use: 'DNS, SSL and caching so pages load fast across Bangladesh.',
    why: 'Puts your site behind a fast global network with free SSL, caching and protection from attacks, so pages load quickly in Bangladesh.',
    points: ['Free SSL certificate', 'Faster loading pages', 'Protection from attacks'] },
  { id: 'grafana', name: 'Grafana', icon: 'siGrafana', color: '#F46800', tabs: ['cloud'], for: 'Monitoring', use: 'Live dashboards for server health and sensor data.',
    why: 'Live dashboards for server health and device data. We see problems early, often before they affect your users.',
    points: ['Live server dashboards', 'Alerts when something’s wrong', 'Charts for sensor data'] },

  // IoT
  { id: 'arduino', name: 'Arduino', icon: 'siArduino', color: '#00878F', tabs: ['iot'], for: 'Prototypes', use: 'Quick sensor prototypes that prove an idea before custom hardware.',
    why: 'Before building custom hardware, we prove the idea with Arduino boards and real sensors. Cheap to try, quick to change.',
    points: ['Fast proof of concept', 'Real sensors, real data', 'Low cost to experiment'] },
  { id: 'esp32', name: 'ESP32', icon: 'siEspressif', color: '#E7352C', tabs: ['iot'], for: 'Devices', use: 'Low-cost Wi-Fi chips inside our connected devices and sensors.',
    why: 'Low-cost chips with built-in Wi-Fi and Bluetooth that power our connected devices: meters, trackers and smart sensors.',
    points: ['Wi-Fi and Bluetooth built in', 'Very low cost per device', 'Low-power battery modes'] },
  { id: 'raspberrypi', name: 'Raspberry Pi', icon: 'siRaspberrypi', color: '#A22846', tabs: ['iot'], for: 'Gateways', use: 'Small Linux computers for gateways, kiosks and on-site processing.',
    why: 'Small Linux computers we use as gateways between devices and the cloud, or for kiosks and on-site processing.',
    points: ['Gateways for many sensors', 'Kiosks and displays', 'Works when internet drops'] },
  { id: 'mqtt', name: 'MQTT', icon: 'siMqtt', color: '#660066', tabs: ['iot'], for: 'Messaging', use: 'Light messaging so hundreds of devices report in reliably.',
    why: 'A lightweight messaging system made for devices. Hundreds of sensors can report in reliably, even on weak mobile networks.',
    points: ['Works on weak networks', 'Hundreds of devices', 'Real-time device updates'] },
  { id: 'nodered', name: 'Node-RED', icon: 'siNodered', color: '#8F0000', tabs: ['iot'], for: 'Automation', use: 'Wires device data to dashboards and alerts without heavy code.',
    why: 'Connects device data to dashboards, alerts and other apps visually. Great for quick automations and changes without heavy code.',
    points: ['Visual automations', 'SMS or email alerts', 'Quick changes later'] },
  { id: 'platformio', name: 'PlatformIO', icon: 'siPlatformio', color: '#F5822A', tabs: ['iot'], for: 'Firmware', use: 'Repeatable firmware builds and tests for embedded devices.',
    why: 'Professional firmware development: the same build on every machine, automated tests, and updates you can repeat reliably.',
    points: ['Repeatable firmware builds', 'Automated firmware tests', 'Supports many boards'] },

  // quality & teamwork
  { id: 'cypress', name: 'Cypress', icon: 'siCypress', color: '#2E9F79', tabs: ['team'], for: 'Web testing', use: 'End-to-end tests for web apps, run on every change.',
    why: 'Automated tests that use your web app like a real user would, run on every change so new features don’t break old ones.',
    points: ['Real user flows tested', 'Runs on every change', 'Screenshots of failures'] },
  { id: 'sentry', name: 'Sentry', icon: 'siSentry', color: '#362D59', tabs: ['team'], for: 'Live apps', use: 'Alerts us to crashes in live apps, often before you notice them.',
    why: 'If your live app crashes or throws an error, we get an alert with the details, often before you or your users report it.',
    points: ['Instant crash alerts', 'Exact error details', 'Faster fixes after launch'] },
];
