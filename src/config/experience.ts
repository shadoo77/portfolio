import type { Locale } from "@/i18n/routing";

type Localized<T> = Record<Locale, T>;

export type ExperienceEntry = {
  company: string;
  role: string;
  location: string;
  period: Localized<string>;
  group?: Localized<string>;
  bullets: Localized<string[]>;
};

export const experience: ExperienceEntry[] = [
  {
    company: "This is Development B.V.",
    role: "Frontend Developer",
    location: "Utrecht, NL",
    period: {
      en: "Oct 2022 — Present",
      nl: "okt 2022 — heden",
      ar: "أكتوبر ٢٠٢٢ — الآن",
    },
    bullets: {
      en: [
        "Own frontend architecture for client platforms in Next.js, Vite and Tailwind, and set the component and code-review standards the team follows.",
        "Deliver full-stack features by integrating Laravel and Inertia.js into a single React codebase.",
        "Led technical SEO and performance audits that improved organic visibility and conversion.",
        "Introduced AI-assisted workflows (Claude Code, LLMs) that cut feature delivery time by roughly 40%.",
      ],
      nl: [
        "Verantwoordelijk voor de frontend-architectuur van klantplatformen in Next.js, Vite en Tailwind; stelt de component- en code review-standaarden voor het team vast.",
        "Levert full-stack features door Laravel en Inertia.js te integreren in één React-codebase.",
        "Leidde technische SEO- en performance-audits die de organische zichtbaarheid en conversie verbeterden.",
        "Introduceerde AI-ondersteunde workflows (Claude Code, LLM's) die de featurelevertijd met circa 40% verkortten.",
      ],
      ar: [
        "أدير هندسة الواجهة الأمامية لمنصات العملاء باستخدام Next.js وVite وTailwind، وأضع معايير المكوّنات ومراجعة الكود التي يتبعها الفريق.",
        "أسلم مزايا متكاملة عبر دمج Laravel وInertia.js في قاعدة كود React واحدة.",
        "قدت تدقيقات تقنية لتحسين محركات البحث والأداء أفضت إلى تحسين الظهور العضوي والتحويل.",
        "أدخلت سير عمل مدعومًا بالذكاء الاصطناعي (Claude Code ونماذج اللغة) قلّل وقت تسليم المزايا بنحو 40%.",
      ],
    },
  },
  {
    company: "Gofilex Film B.V.",
    role: "Frontend Developer",
    location: "Zeist, NL",
    period: {
      en: "Mar 2022 — Sep 2022",
      nl: "mrt 2022 — sep 2022",
      ar: "مارس ٢٠٢٢ — سبتمبر ٢٠٢٢",
    },
    group: {
      en: "Fixed-term roles · 2021–2022",
      nl: "Tijdelijke contracten · 2021–2022",
      ar: "أدوار محددة المدة · ٢٠٢١–٢٠٢٢",
    },
    bullets: {
      en: [
        "Rebuilt legacy React components and modular Sass into a faster, more maintainable media delivery platform.",
        "Added Cypress and Playwright regression coverage alongside the rebuild so migrating off legacy components didn't break live delivery workflows.",
      ],
      nl: [
        "Herschreef legacy React-componenten en modulaire Sass tot een sneller en beter onderhoudbaar mediaplatform.",
        "Voegde Cypress- en Playwright-regressietests toe naast de rebuild, zodat de migratie van legacy-componenten live leveringsprocessen niet brak.",
      ],
      ar: [
        "أعدت بناء مكوّنات React القديمة وSass المعيارية إلى منصة توصيل وسائط أسرع وأسهل صيانة.",
        "أضفت اختبارات انحدار بـ Cypress وPlaywright إلى جانب إعادة البناء، حتى لا تُعطّل عملية الانتقال من المكوّنات القديمة مسارات التسليم الحيّة.",
      ],
    },
  },
  {
    company: "4net Interactive (Conclusion)",
    role: "Frontend Developer",
    location: "Driebergen-Rijsenburg, NL",
    period: {
      en: "Nov 2021 — Mar 2022",
      nl: "nov 2021 — mrt 2022",
      ar: "نوفمبر ٢٠٢١ — مارس ٢٠٢٢",
    },
    group: {
      en: "Fixed-term roles · 2021–2022",
      nl: "Tijdelijke contracten · 2021–2022",
      ar: "أدوار محددة المدة · ٢٠٢١–٢٠٢٢",
    },
    bullets: {
      en: [
        "Built complex React interfaces and a reusable Material-UI component library to WCAG accessibility standards.",
        "Kept the component library consistent across the project so new screens reused tested building blocks instead of bespoke CSS.",
      ],
      nl: [
        "Bouwde complexe React-interfaces en een herbruikbare Material-UI componentbibliotheek volgens WCAG-toegankelijkheidsrichtlijnen.",
        "Hield de componentbibliotheek consistent binnen het project, zodat nieuwe schermen geteste bouwstenen hergebruikten in plaats van eigen CSS.",
      ],
      ar: [
        "بنيت واجهات React معقّدة ومكتبة مكوّنات Material-UI قابلة لإعادة الاستخدام وفق معايير وصول WCAG.",
        "حافظت على اتساق مكتبة المكوّنات داخل المشروع، فاستخدمت الشاشات الجديدة مكوّنات مُختبَرة بدلًا من CSS مخصّص لكل شاشة.",
      ],
    },
  },
  {
    company: "We Are Eves",
    role: "Fullstack Developer",
    location: "Amsterdam, NL",
    period: {
      en: "Apr 2020 — Nov 2021",
      nl: "apr 2020 — nov 2021",
      ar: "أبريل ٢٠٢٠ — نوفمبر ٢٠٢١",
    },
    bullets: {
      en: [
        "Scaled a social-commerce platform with React/Next.js and built Node.js/TypeScript REST APIs and microservices.",
        "Built authentication and session flows, Mongoose data models and the Material-UI surfaces the platform's brand and consumer pages were built on.",
      ],
      nl: [
        "Schaalde een social-commerceplatform met React/Next.js en bouwde Node.js/TypeScript REST-API's en microservices.",
        "Bouwde authenticatie- en sessieflows, Mongoose-datamodellen en de Material-UI-oppervlakken waarop de merk- en consumentenpagina's van het platform draaiden.",
      ],
      ar: [
        "وسّعت منصة تجارة اجتماعية باستخدام React/Next.js وبنيت واجهات REST وخدمات مصغّرة بـ Node.js/TypeScript.",
        "بنيت تدفّقات المصادقة وإدارة الجلسات ونماذج بيانات Mongoose وواجهات Material-UI التي قامت عليها صفحات العلامات والمستهلكين في المنصة.",
      ],
    },
  },
  {
    company: "KleurRijker B.V.",
    role: "Fullstack Developer",
    location: "Amersfoort, NL",
    period: {
      en: "Apr 2019 — Apr 2020",
      nl: "apr 2019 — apr 2020",
      ar: "أبريل ٢٠١٩ — أبريل ٢٠٢٠",
    },
    bullets: {
      en: [
        "Built full-stack features for KleurRijker's digital learning environment — React and Material-UI on the front end, Node.js/Express with MongoDB and Mongoose behind it — supporting NT2 learners working through their inburgering modules.",
      ],
      nl: [
        "Bouwde full-stack features voor de digitale leeromgeving van KleurRijker — React en Material-UI in de frontend, Node.js/Express met MongoDB en Mongoose erachter — voor NT2-cursisten die hun inburgeringsmodules doorliepen.",
      ],
      ar: [
        "بنيت مزايا متكاملة لبيئة التعلّم الرقمية في KleurRijker — React وMaterial-UI في الواجهة، وNode.js/Express مع MongoDB وMongoose في الخلفية — لمتعلّمي اللغة الهولندية (NT2) أثناء إنجاز وحدات الاندماج.",
      ],
    },
  },
];
