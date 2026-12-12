export type CaseStudy = {
  summary: string;
  role: string;
  tracking: string;
  problem: string;
  built: string[];
  result: string;
  gallery: { src?: string; label: string }[];
};

export type ClientProject = {
  slug: string;
  name: string;
  industry: string;
  description: string;
  stack: string[];
  url: string;
  screenshot?: string;
  caseStudy?: CaseStudy;
};

export type Product = {
  slug: string;
  name: string;
  description: string;
  url: string;
  linkLabel: string;
  screenshot?: string;
};

export const profile = {
  name: "Jonathan Plaisted",
  eyebrow: "Full stack engineer · React/Next.js · Headless CMS · Analytics",
  headline: "I build fast, data-driven web apps in React and Next.js.",
  intro:
    "50+ production sites for teams in finance, SaaS, AI, robotics, edge computing, medical, sports, and politics. Next.js on headless CMSs and custom WordPress, with GA4, Google Tag Manager, and schema markup built in.",
  email: "jonathan.plaisted@outlook.com",
  linkedin: "https://www.linkedin.com/in/jonathan-plaisted/",
  resume: "/resume.pdf",
  availability: "Open to remote and Cincinnati-area hybrid roles.",
};

export const stats = [
  { value: "50+", label: "production sites shipped" },
  { value: "8", label: "industries served" },
  { value: "4", label: "headless CMSs in production" },
  { value: "GA4 + GTM", label: "tracking on every build" },
];

export const clientWork: ClientProject[] = [
  {
    slug: "arc",
    name: "Arc",
    industry: "Finance",
    description: "Cash management for tech companies. Next.js site on Strapi.",
    stack: ["Next.js", "Strapi", "Vercel", "HubSpot", "GA4"],
    url: "https://www.joinarc.com/",
    screenshot: "/work/arc.png",
    caseStudy: {
      summary:
        "Rebuilt Arc's marketing site in Next.js on Strapi, with a component library the marketing team uses to build pages and live rates pulled from an API.",
      role: "Full stack developer",
      tracking: "HubSpot · GA4",
      problem:
        "Arc's old site couldn't show live numbers. Yields and rates were typed in by hand, so they went stale every time the figures moved, and new pages needed a developer.",
      built: [
        "A large share of the site's React components, built to be reused across pages",
        "Many of the pages themselves, including pricing, product pages, and the DACA landing page",
        "Rates on the site pulled live from an API instead of hard-coded",
        "Strapi content models so the marketing team can edit and publish pages",
      ],
      result:
        "Arc's rates now update on the site on their own, and the marketing team publishes pages and blog posts from Strapi using the components I built.",
      gallery: [
        { src: "/work/arc-pricing.png", label: "Pricing page" },
        { src: "/work/arc-daca.png", label: "DACA landing page" },
        { src: "/work/arc-blog.png", label: "Blog" },
      ],
    },
  },
  {
    slug: "f2",
    name: "F2",
    industry: "Finance / AI",
    description: "AI platform for global credit. Marketing site on Next.js with a headless CMS.",
    stack: ["Next.js", "Sanity", "Vercel", "HubSpot", "GA4"],
    url: "https://f2.ai/",
    screenshot: "/work/f2.png",
  },
  {
    slug: "armada",
    name: "Armada",
    industry: "Edge computing",
    description: "Edge computing company. Next.js site on a Strapi CMS.",
    stack: ["Next.js", "Strapi", "GTM", "HubSpot"],
    url: "https://www.armada.ai/",
    screenshot: "/work/armada.png",
  },
  {
    slug: "bolt",
    name: "Bolt",
    industry: "Payments",
    description: "Payments and one-click checkout. Next.js marketing site on Strapi.",
    stack: ["Next.js", "Strapi", "GTM", "HubSpot"],
    url: "https://www.boltapp.com/",
    screenshot: "/work/bolt.png",
  },
  {
    slug: "kargo",
    name: "Kargo",
    industry: "AI / Logistics",
    description: "AI computer vision for loading docks. Next.js on Prismic.",
    stack: ["Next.js", "Prismic", "GTM", "HubSpot"],
    url: "https://www.kargo.ai/",
    screenshot: "/work/kargo.png",
  },
  {
    slug: "vinci",
    name: "Vinci",
    industry: "AI / Engineering",
    description: "Physics AI for engineering simulation. Custom WordPress theme.",
    stack: ["WordPress", "Yoast", "GTM", "HubSpot"],
    url: "https://www.getvinci.ai/",
    screenshot: "/work/vinci.png",
  },
  {
    slug: "bay-alarm-medical",
    name: "Bay Alarm Medical",
    industry: "Medical",
    description: "Medical alert systems. Custom WordPress theme with ACF.",
    stack: ["WordPress", "ACF", "Yoast", "GTM"],
    url: "https://www.bayalarmmedical.com/",
    screenshot: "/work/bay-alarm-medical.png",
  },
  {
    slug: "bioimaging-north-america",
    name: "BioImaging North America",
    industry: "Science / Nonprofit",
    description: "Scientific imaging network. Custom WordPress theme.",
    stack: ["WordPress", "Yoast", "GTM", "GA4"],
    url: "https://www.bioimagingnorthamerica.org/",
    screenshot: "/work/bioimaging-north-america.png",
  },
];

export const products: Product[] = [
  {
    slug: "sommet-industries",
    name: "Sommet Industries",
    description: "AI search readiness for small businesses: schema, GA4/GTM, and site fixes.",
    url: "https://sommetindustries.com/",
    linkLabel: "Visit site →",
    screenshot: "/work/sommet-industries.png",
  },
  {
    slug: "backlynx",
    name: "BackLynx",
    description: "Finds people on social media already looking for your product. Next.js, Firebase.",
    url: "https://backlynx.ai/",
    linkLabel: "Visit site →",
    screenshot: "/work/backlynx.png",
  },
  {
    slug: "wordgulp",
    name: "WordGulp",
    description: "Language-learning web app. Next.js, Firebase.",
    url: "https://wordgulp.com/",
    linkLabel: "Visit site →",
    screenshot: "/work/wordgulp.png",
  },
  {
    slug: "wp-template-report",
    name: "WP Template Report",
    description: "Chrome extension that maps each WordPress page to its template.",
    url: "https://chromewebstore.google.com/detail/wp-template-report-genera/kpfpomgllokecbkeicefbhnakpfpaacn",
    linkLabel: "View in Chrome Web Store →",
    screenshot: "/work/wp-template-report.png",
  },
];

export const about = [
  "I'm a full stack developer in Ohio. For nearly four years I built and maintained client sites end to end at a digital agency: front end, CMS, tracking, and launch. Before that I was an aviation electrician in the U.S. Navy, where I led a 10-person maintenance team.",
  "I like work where the site has a job to do and the numbers show whether it's doing it.",
];

export const skills = [
  { group: "Front end", items: "React, Next.js, JavaScript, HTML, CSS, Vue.js" },
  { group: "CMS", items: "Strapi, Sanity, Prismic, Contentful, WordPress (PHP, ACF), Webflow, Framer" },
  { group: "Analytics and marketing", items: "GA4, Google Tag Manager, schema markup, HubSpot, Mailchimp" },
  { group: "Hosting", items: "Vercel, Netlify, Firebase, AWS" },
];