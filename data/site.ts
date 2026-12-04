/**
 * Content for the redesigned portfolio.
 *
 * Sources: résumé PDF, GitHub profile README, and Qasim's own notes.
 * Anything marked `placeholder: true` or `TODO(verify)` is dummy / unconfirmed
 * and must be checked before going live. The original `data/index.ts` is kept
 * untouched (testimonials and company logos are reused from it).
 */

export const site = {
  name: "Qasim Ali",
  role: "Full-Stack JavaScript & AI Engineer",
  location: "Karachi, Pakistan",
  timezone: "Asia/Karachi",
  timezoneLabel: "PKT",
  email: "qasimali357i@gmail.com",
  resume: "/Qasim_Ali_Resume.pdf",
  years: 4,
  available: true,
  socials: [
    { label: "GitHub", href: "https://github.com/Qasim-Alii" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/qasim-ali7/" },
  ],
} as const;

export type ProjectCategory =
  | "AI"
  | "Marketplace"
  | "E-commerce"
  | "Dashboard"
  | "Booking"
  | "Web3"
  | "Social";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  tagline: string;
  summary: string;
  overview: string;
  highlights: string[];
  stack: string[];
  role: string;
  link?: string;
  image?: string;
  imageFit?: "cover" | "contain";
  featured?: boolean;
  ai?: "rag" | "mcp";
  placeholder?: boolean;
};

export const projects: Project[] = [
  // ─── AI systems ──────────────────────────────────────────────────────────
  {
    slug: "medical-report-assistant",
    // TODO(verify): real product name, stack and role.
    title: "ABC Health",
    category: "AI",
    tagline: "RAG assistant for medical reports",
    summary:
      "A clinic platform — web dashboard and mobile app — where patients upload lab reports and ask plain-language questions about their own results.",
    overview:
      "Most patients can't read a lab report. This platform lets them upload one and simply ask what it means. A retrieval-augmented generation pipeline turns each report into a searchable, patient-scoped knowledge base, so every answer is grounded in the patient's actual values — and the context is remembered for follow-up questions, reminders, doctor bookings and medicine orders.",
    highlights: [
      "RAG pipeline: report parsing, chunking, embeddings and per-patient vector search",
      "Grounded answers in plain language, citing the values they're based on",
      "Persistent patient context across sessions for follow-up questions",
      "Reminders, doctor booking and medicine ordering connected to the assistant",
      "Shipped across a clinic dashboard and a patient mobile app",
    ],
    stack: ["RAG", "LLM API", "Embeddings", "Vector search", "Node.js", "React"],
    role: "Full-stack & AI integration",
    ai: "rag",
    placeholder: true,
  },
  {
    slug: "hr-mcp-assistant",
    // TODO(verify): real product name, stack and role.
    title: "ABC People",
    category: "AI",
    tagline: "MCP layer for an HR management system",
    summary:
      "An MCP integration that connects a company's HR database to its dashboard, so HR teams can ask questions in plain language and get answers from live data.",
    overview:
      "HR teams were exporting spreadsheets to answer simple questions. This system exposes the company database to an LLM through a Model Context Protocol server with a small set of well-defined tools — so staff can ask about leave, headcount or attendance directly in the HR dashboard, and the model fetches exactly the data it needs.",
    highlights: [
      "MCP server exposing scoped, typed tools over the company database",
      "Natural-language querying built into the existing HR dashboard UI",
      "Multi-step tool calls (look up an employee, then their leave balance)",
      "Data accessed through tools rather than open-ended queries",
    ],
    stack: ["MCP", "LLM API", "Tool calling", "Node.js", "SQL", "React"],
    role: "Full-stack & AI integration",
    ai: "mcp",
    placeholder: true,
  },

  // ─── Featured product work ──────────────────────────────────────────────
  {
    slug: "agile-falcon",
    title: "Agile Falcon",
    category: "Booking",
    tagline: "Corporate event management platform",
    summary:
      "An event platform connecting delegates and sponsors through smart meeting scheduling, live agendas and personalised invitations.",
    overview:
      "Agile Falcon runs corporate conferences end to end. I built full-stack features across the delegate and sponsor experience — from profiles and invitations to meeting scheduling, real-time agenda updates and the admin dashboards organisers use on the day.",
    highlights: [
      "Smart meeting scheduling between delegates and sponsors",
      "Real-time agenda updates and notifications",
      "Personalised invitations and profile management",
      "Admin dashboards for event organisers",
    ],
    stack: ["React", "Node.js", "Next.js", "TypeScript", "Tailwind CSS"],
    role: "Full-stack developer",
    link: "https://agilefalconsg.com",
    image: "/p10.png",
    featured: true,
  },
  {
    slug: "syssel",
    title: "Syssel",
    category: "Marketplace",
    tagline: "Dual-role services marketplace",
    summary:
      "A marketplace across web, iOS and Android where people post jobs or offer services — with bookings, payments and real-time chat.",
    overview:
      "Syssel lets anyone be a customer or a provider. Working across front end and back end with the team, I handled booking flows, provider dashboards and calendars, Stripe Connect payouts, real-time chat, map-based locations, vouchers, gifting and dispute handling.",
    highlights: [
      "Booking flows, provider dashboards and calendars",
      "Stripe Connect payments for a two-sided marketplace",
      "Real-time chat with Socket.io",
      "Maps, vouchers, gifting, discounts and disputes",
    ],
    stack: ["React", "React Native", "Node.js", "MongoDB", "Stripe", "Socket.io"],
    role: "Full-stack developer",
    link: "https://www.sysselmarket.com/",
    image: "/p6.png",
    imageFit: "contain",
    featured: true,
  },
  {
    slug: "dogtor",
    title: "Dogtor",
    category: "Marketplace",
    tagline: "All-in-one marketplace",
    summary:
      "One platform connecting users with restaurants, supermarkets, pharmacies, clinics and retail stores — with customer and business dashboards.",
    overview:
      "Dogtor brings shopping, dining, delivery and clinic services into a single product. As a freelance engagement I led development of the full-stack web app — React on the front end, Node.js and Express behind it — including payments, rider tracking and dashboards for both customers and businesses.",
    highlights: [
      "Multi-vertical marketplace: food, grocery, pharmacy, clinics, retail",
      "Customer and business dashboards",
      "Payments and rider tracking",
      "Led development and deployment as a freelance project",
    ],
    stack: ["React", "Node.js", "Express", "Payments", "Rider tracking"],
    role: "Lead developer (freelance)",
    link: "https://dogtor-webapp.vercel.app/",
    image: "/p4.png",
    featured: true,
  },
  {
    slug: "fannet",
    title: "Fannet",
    category: "Dashboard",
    tagline: "Sales analytics dashboard",
    summary:
      "A scalable CMS dashboard for tracking leads, KPIs, onboarding metrics and sales performance with interactive charts and dynamic reports.",
    overview:
      "Fannet gives sales teams one place to see what's working. I developed the dashboard's analytics pages, interactive charts and reporting, along with role-based access control and responsive layouts that keep the data readable on any screen.",
    highlights: [
      "Interactive charts for leads, KPIs and onboarding",
      "Role-based access control",
      "Modular analytics pages and dynamic reporting",
      "Responsive dashboards across devices",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "RBAC"],
    role: "Frontend developer",
    link: "https://fannet.vercel.app/leads",
    image: "/p9.png",
    featured: true,
  },

  // ─── Archive ─────────────────────────────────────────────────────────────
  {
    slug: "glovo",
    title: "Glovo",
    category: "Marketplace",
    tagline: "Food & grocery delivery platform",
    // TODO(verify): links to glovoapp.com — confirm the nature of this work.
    summary:
      "Restaurant discovery, order management, real-time delivery tracking and secure payments for food and grocery delivery.",
    overview:
      "A full-stack food and grocery delivery platform with restaurant discovery, order management, real-time delivery tracking, secure payments and REST API integrations behind a responsive interface.",
    highlights: [
      "Restaurant discovery and order management",
      "Real-time delivery tracking",
      "Secure payments and REST API integrations",
    ],
    stack: ["React", "Node.js", "REST APIs", "Payments"],
    role: "Full-stack developer",
    link: "https://glovoapp.com/en",
  },
  {
    slug: "247-seating",
    title: "247 Seating",
    category: "Booking",
    tagline: "Restaurant reservation platform",
    summary:
      "A reservation system with real-time table occupancy, booking management, staff dashboards and seating schedules.",
    overview:
      "247 Seating runs a restaurant's front of house. The full-stack system covers real-time table occupancy, booking management, staff dashboards, seating schedules and the day-to-day operational workflows behind them.",
    highlights: [
      "Real-time table occupancy",
      "Booking management and seating schedules",
      "Staff dashboards and operational workflows",
    ],
    stack: ["Node.js", "Express", "EJS", "MongoDB", "REST APIs"],
    role: "Full-stack developer",
    link: "https://247seating.com/",
  },
  {
    slug: "taskbound",
    title: "TaskBound",
    category: "Web3",
    tagline: "Web3 bounty platform",
    summary:
      "A decentralised bounty platform supporting Ethereum and Solana, with MetaMask authentication, referrals and reward distribution.",
    overview:
      "TaskBound lets projects post bounties and reward contributors on-chain. The platform supports Ethereum and Solana, MetaMask authentication, a referral system, project creation and reward distribution.",
    highlights: [
      "Ethereum and Solana support",
      "MetaMask wallet authentication",
      "Referral system and reward distribution",
    ],
    stack: ["React", "Node.js", "Ethereum", "Solana", "MetaMask"],
    role: "Full-stack developer",
    link: "https://www.app.taskbound.io/",
  },
  {
    slug: "made-work",
    title: "Made Work",
    category: "Dashboard",
    tagline: "Business management platform",
    summary:
      "A full-featured business management web app with responsive dashboards, reusable UI and AWS deployment.",
    overview:
      "Made Work is a business management platform built with React and Node.js. I designed clean, responsive interfaces with Tailwind CSS, handled API integration for seamless data flow, and deployed on AWS (EC2 and S3) for scalability and uptime.",
    highlights: [
      "Responsive dashboards and reusable components",
      "API integration across the platform",
      "Deployed on AWS EC2 and S3",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "AWS"],
    role: "Full-stack developer",
    link: "https://made-work.com/",
    image: "/p8.png",
  },
  {
    slug: "kicks",
    title: "Kicks.co",
    category: "E-commerce",
    tagline: "Sneaker reselling marketplace",
    summary:
      "A high-performance sneaker marketplace with product listings, search, cart and order management.",
    overview:
      "Kicks.co is an e-commerce platform focused on sneaker reselling. I implemented product listing, search and order management modules with React, Express and MongoDB, with an optimised front end for fast browsing.",
    highlights: [
      "Product catalogue and search",
      "Cart and order management",
      "Optimised frontend performance",
    ],
    stack: ["React", "Express", "MongoDB", "REST APIs"],
    role: "Full-stack developer",
    link: "https://kicks.co/",
    image: "/p5.png",
  },
  {
    slug: "java-times-caffe",
    title: "Java Times Caffe",
    category: "E-commerce",
    tagline: "Franchise investment platform",
    summary:
      "A platform that lets users invest in coffee franchises and purchase digital shares.",
    overview:
      "Java Times Caffe opened franchise investment to the public. I developed the app's front end — authentication, investment flows and API integration — in a responsive interface.",
    highlights: [
      "Digital share purchasing flows",
      "Authentication and API integration",
      "Responsive investment UI",
    ],
    stack: ["React", "Next.js", "Authentication", "API integration"],
    role: "Frontend developer",
    link: "https://investin.javatimescaffe.com/",
    image: "/p7.png",
  },
  {
    slug: "scott-l-miller-books",
    title: "Scott L. Miller Books",
    category: "E-commerce",
    tagline: "Book store & digital reading",
    summary:
      "Online book sales across hardcover, paperback and e-book, with a reader dashboard, print-on-demand and Square payments.",
    overview:
      "An e-commerce and digital reading platform for an author. I maintained the dashboard where readers access purchased e-books, integrated Lulu's print-on-demand API and connected Square for checkout.",
    highlights: [
      "Hardcover, paperback and e-book purchasing",
      "Reader dashboard for purchased e-books",
      "Lulu print-on-demand and Square payments",
    ],
    stack: ["React", "Laravel", "Redux Toolkit", "Lulu API", "Square"],
    role: "Full-stack developer",
    link: "https://scottlmillerbooks.com/",
  },
  {
    slug: "our-story",
    title: "OurStory",
    category: "Social",
    tagline: "Real-time chat application",
    summary:
      "Functional components for a social app — real-time chat, notifications and social interactions.",
    overview:
      "OurStory is a social chat application. I led the creation of its functional components, ensuring a smooth experience for real-time chatting, notifications and social interactions.",
    highlights: [
      "Real-time chat",
      "Notifications",
      "Social interactions",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Stream"],
    role: "Frontend developer",
    link: "https://ourstory.andrewamgad.com/",
    image: "/p2.png",
  },
  {
    slug: "amzgeeks",
    title: "AMZGeeks",
    category: "E-commerce",
    tagline: "Automation & brand management",
    summary:
      "A platform offering tailored automation and brand management solutions for online sellers.",
    overview:
      "AMZGeeks helps e-commerce sellers automate and manage their brands. I developed the platform's web experience presenting its tailored solutions for online sellers.",
    highlights: ["Seller-focused service platform", "Responsive marketing site"],
    stack: ["React", "TypeScript", "Tailwind CSS"],
    role: "Frontend developer",
    link: "https://amzgeeks.com/",
    image: "/p3.png",
  },
  {
    slug: "food-delivery",
    // TODO(verify): previously labelled "UberEats" and linked to ubereats.com.
    title: "UberEats",
    category: "Marketplace",
    tagline: "Food delivery service",
    summary:
      "A food delivery service partnering with restaurants for fast, reliable access to favourite meals.",
    overview:
      "A dedicated food delivery service built in partnership with restaurants, focused on a seamless experience for customers who want fast and reliable access to their favourite meals.",
    highlights: ["Restaurant partnerships", "Ordering experience", "Responsive UI"],
    stack: ["React", "TypeScript", "Tailwind CSS"],
    role: "Frontend developer",
    link: "https://www.ubereats.com/",
    image: "/p1.png",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const experience = [
  {
    company: "Code Rivals",
    role: "JavaScript Developer (MERN Stack)",
    period: "Mar 2024 — Present",
    location: "Karachi, PK",
    current: true,
    points: [
      "Architected and maintained scalable full-stack infrastructure for large-scale applications, with a focus on code reusability.",
      "Implemented RESTful APIs and integrated third-party services to extend functionality and efficiency.",
      "Designed and built custom web applications — doctor appointment systems, marketplaces, e-commerce and chat apps — with high modularity.",
      // TODO(verify): confirm which role the RAG / MCP work belongs to.
      "Integrated AI features into production products, including RAG pipelines and MCP tool servers.",
    ],
    stack: ["React", "Next.js", "Node.js", "Express", "MongoDB", "TypeScript", "LLM APIs"],
  },
  {
    company: "Quantrix",
    role: "Associate JavaScript Developer",
    period: "Jan 2023 — Feb 2024",
    location: "Karachi, PK",
    points: [
      "Collaborated with cross-functional teams — designers, QA and product managers — to deliver client-centric solutions within agile sprints.",
      "Optimised performance using React and Next.js, and contributed to component libraries for consistency across applications.",
    ],
    stack: ["React", "Next.js", "JavaScript", "REST APIs"],
  },
  {
    // TODO(verify): kept from the previous site; not on the current résumé.
    company: "Wide Dimension",
    role: "Frontend Engineer Intern",
    period: "Apr 2022 — Aug 2022",
    location: "Karachi, PK",
    points: [
      "Built and optimised responsive, cross-browser interfaces with senior developers using modern JavaScript frameworks.",
      "Helped develop a web platform in React.js with a focus on interactivity.",
    ],
    stack: ["React", "JavaScript", "CSS"],
  },
];

export const education = {
  degree: "BS Software Engineering (BSEF)",
  school: "University of Karachi",
  period: "2022 — 2026",
};

export const skillGroups = [
  {
    label: "AI engineering",
    highlight: true,
    items: ["RAG pipelines", "MCP servers", "LLM APIs", "Embeddings", "Vector search", "Agentic workflows", "Tool calling"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Redux Toolkit", "TanStack Query", "Tailwind CSS", "Material UI", "React Native"],
  },
  {
    label: "Backend & APIs",
    items: ["Node.js", "Express.js", "REST APIs", "JWT auth", "WebSockets", "Socket.io"],
  },
  {
    label: "Data",
    items: ["MongoDB", "PostgreSQL", "DynamoDB", "Redis", "Firebase", "Supabase"],
  },
  {
    label: "Cloud & delivery",
    items: ["AWS EC2", "AWS Amplify", "Vercel", "Docker", "GitHub Actions"],
  },
  {
    label: "Integrations",
    items: ["Stripe", "Square", "Lulu API", "MetaMask", "Third-party APIs"],
  },
];

export const process = [
  {
    title: "Discover & plan",
    body: "We map the goals, the users and the riskiest assumptions first — architecture, data model, and where AI genuinely adds value instead of noise.",
  },
  {
    title: "Build in the open",
    body: "Short iterations with working previews. You see real progress every few days, not a big reveal at the end.",
  },
  {
    title: "Ship & iterate",
    body: "Production deployment, monitoring and fast follow-ups. Launch is the start of the feedback loop, not the end of it.",
  },
];

// TODO(verify): carried over from the previous site — confirm each quote, name and title are real and approved.
export const testimonials = [
  {
    quote:
      "Qasim demonstrated exceptional technical skills. Timely delivery, clean code, and excellent problem-solving skills. Our many projects wouldn't have been a success without such attention to detail and expertise in JavaScript across the stack.",
    name: "Sarah Johnson",
    title: "Product Owner at Our Story",
  },
  {
    quote:
      "The project demanded seamless integration between the frontend and backend, and the results were beyond expectations. The application is responsive, efficient, and handles heavy traffic effortlessly. Truly professional work!",
    name: "Jhon Doe",
    title: "CTO of AMZ Geeks",
  },
  {
    quote:
      "It's refreshing to collaborate with a developer who communicates effectively and understands both the technical and business aspects of a project. Every milestone was met with professionalism and expertise. His enthusiasm for every facet of development truly stands out.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "I've worked with many developers, but Qasim stands out with his dedication and technical prowess. Whether debugging complex backend issues or optimizing frontend interfaces, he always delivers excellence.",
    name: "Moin Khan",
    title: "CEO at Code Rivals",
  },
  {
    quote:
      "Collaborating with Qasim was a fantastic experience. His knowledge of modern JavaScript frameworks and dedication to delivering high-quality code made a significant impact on our project's success.",
    name: "Michael Brown",
    title: "CEO of Dogtor",
  },
];

// TODO(verify): carried over from the previous site — confirm these are companies you actually worked with.
export const companies = [
  {
    id: 1,
    name: "cloudinary",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  {
    id: 2,
    name: "appwrite",
    img: "/app.svg",
    nameImg: "/appName.svg",
  },
  {
    id: 3,
    name: "HOSTINGER",
    img: "/host.svg",
    nameImg: "/hostName.svg",
  },
  {
    id: 4,
    name: "stream",
    img: "/s.svg",
    nameImg: "/streamName.svg",
  },
  {
    id: 5,
    name: "docker.",
    img: "/dock.svg",
    nameImg: "/dockerName.svg",
  },
];
