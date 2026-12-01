export const profile = {
  name: "Vojin Krstić",
  initials: "VK",
  // Put your photo in /public (e.g. /public/vojin.jpg) and set the path here.
  // While it is empty, the emoji avatar is shown.
  photo: "/vojin.jpg",
  role: "Full-Stack Developer",
  title: "Frontend / Full-Stack Developer",
  location: "Belgrade, Serbia",
  resume: "Download my CV",
  cv: "/CV-Vojin Krstic.pdf",
  email: "vojinkrstic1@gmail.com",
  github: "https://github.com/VojinKrstic",
  linkedin: "https://www.linkedin.com/in/vojin-krstic-994905250/",
  studio: "https://webmajstori.vercel.app",
};


export const skillGroups = [
  {
    title: "Front-end",
    tags: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Sass",
      "Tailwind CSS",
      "styled-components",
      "shadcn/ui",
    ],
  },
  {
    title: "Back-end",
    tags: [
      "Node.js",
      "Express.js",
      "PHP",
      "Laravel",
      "Inertia.js",
    ],
  },
  {
    title: "State Management",
    tags: [
      "Redux",
      "Zustand",
    ],
  },
  {
    title: "APIs & Data",
    tags: [
      "RESTful APIs",
      "Axios",
    ],
  },
  {
    title: "Databases",
    tags: [
      "MySQL",
      "MSSQL",
      "MongoDB",
      "PostgreSQL",
      "SQLite",
      "Prisma (ORM)",
    ],
  },
  {
    title: "Data Fetching & Validation",
    tags: [
      "TanStack Query",
      "Zod",
    ],
  },
  {
    title: "Testing",
    tags: [
      "Jest",
      "Vitest",
      "Playwright (E2E)",
    ],
  },
  {
    title: "Tools & Platforms",
    tags: [
      "Git",
      "AWS",
      "Bitbucket",
      "Jira",
      "Electron",
      "Vercel",
      "GitHub Actions (CI)",
    ],
  },
  {
  title: "AI-Assisted Development",
  tags: [
    "Claude",
    "Cursor",
    "GitHub Copilot",
    "ChatGPT",
    "Anthropic Claude API",
  ],
  },
  {
    title: "SEO & Performance",
    tags: [
      "Technical SEO",
      "On-Page SEO",
      "Image Optimization",
      "Performance Optimization",
    ],
  },
];

export const experience = [
  {
    role: "Co-Founder & Full-Stack Engineer",
    org: "Web Majstori",
    date: "2026 - Present",
    bullets: [
      "Co-founded a web development studio and delivered seven client projects (websites, webshops and web applications) for small businesses across multiple industries.",
      "Designed and developed a production-ready business website for RA Global using Next.js, TypeScript and Tailwind CSS, including technical and on-page SEO, image optimization and local search optimization.",
      "Built an auto parts webshop with a product catalog, cart, orders and an admin panel using Next.js, Prisma, SQLite and Tailwind CSS.",
      "Developed websites for a furniture showroom (online catalog), a home-style restaurant (digital menu and reservations) and a veterinary clinic with a pet shop offering.",
      "Built a hair salon website with an online booking system and a Node.js back end for managing appointments.",
      "Built a full-stack barbershop booking app with Next.js, TypeScript and PostgreSQL, including an AI feature that turns free-text requests into bookings.",
      "Used Claude (Anthropic) as an AI coding assistant to speed up development, debugging, code reviews and documentation.",
      "Managed the full client lifecycle: requirements gathering, design, development, testing across devices, deployment (Vercel, domains, SSL) and post-launch support.",
    ],
  },
  {
    role: "Frontend Developer",
    org: "Full time · Vrize",
    date: "2022 - 2026",
    bullets: [
      "Led the development of a passwordless login feature for a fast food industry Next.js application, built in TypeScript, owning its architecture, state management, API integration and user flow. This cut login time by ~25% and reduced friction in the authentication flow.",
      "Built responsive, user-friendly interfaces and improved load times by ~20%, wrote unit tests with Jest and collaborated closely with cross-functional teams.",
      'Developed an "upsell" feature for a food industry project using React.js and Redux, contributing to a ~15% increase in average order value and improving overall user experience and application scalability.',
      "Contributed to feature development and bug fixes for a medical clinic application using React.js and Redux, with AWS CodeCommit for version control and collaboration.",
      "Developed a proof of concept for a marine industry project, combining Next.js for server-side rendering with Electron.js to deliver a desktop application, demonstrating feasibility and reducing initial development uncertainty.",
    ],
  },
  {
    role: "React.js Developer",
    org: "Freelance · Wikibet",
    date: "2022",
    bullets: [
      "Worked on front-end development, building user interfaces with React.js for a betting platform.",
      "Created reusable components, managed application state and implemented UI features.",
      "Tech stack: React.js, JavaScript, CSS, Sass, Redux, Axios, MUI, Git.",
    ],
  },
  {
    role: "Earlier Freelance Work",
    org: "Freelance · OŠ Živomir Savković, Čađavi Šumadinac",
    date: "2021",
    bullets: [
      "Designed and implemented an elementary school website using WordPress and PHP.",
      "Designed and implemented a restaurant management application in Java.",
    ],
  },
];

export const workIntro =
  "A selection of projects I have built, most of them with Web Majstori, the web development studio I co-founded:";

export const projects: {
  tag: string;
  title: string;
  description: string;
  link?: string;
  linkLabel?: string;
  gradient: string;
}[] = [
  {
    tag: "Web Majstori · 2026",
    title: "Web Majstori - Web Development Studio",
    description:
      "The website of the studio I co-founded, presenting our services (websites, webshops and web applications), our process and the projects we have delivered for small businesses.",
    link: "https://webmajstori.vercel.app",
    gradient: "from-orange-400 to-amber-500",
  },
  {
    tag: "Web Majstori · Website · 2026",
    title: "RA Global - Funeral Services Website",
    description:
      "A website for a funeral company with five business lines (funeral services, stonemasonry, import and wholesale of monuments, catering and a flower shop), each with its own page. Restrained, elegant design, quick contact from every page, fully mobile-friendly, with technical and local SEO. Built with Next.js, TypeScript and Tailwind CSS.",
    link: "https://raglobal.rs",
    gradient: "from-blue-600 to-indigo-700",
  },
  {
    tag: "Web Majstori · Web App · 2026",
    title: "Barbershop Booking App",
    description:
      "A full-stack booking app: customers register, pick a service and a free time slot, and manage their bookings, while the owner sees the daily schedule. Features secure login, real-time availability, protection against double bookings and AI-powered booking from plain-language requests. Built with Next.js, TypeScript and PostgreSQL.",
    link: "https://webmajstori.vercel.app/projekti/berbernica-zakazivanje",
    linkLabel: "View project",
    gradient: "from-gray-700 to-gray-900",
  },
  {
    tag: "Web Majstori · Webshop · 2026",
    title: "Auto Parts Webshop",
    description:
      "A complete online store for new and used car parts: search by vehicle model, cart and ordering, and an admin panel for managing products and orders. Built with Next.js, Prisma, SQLite and Tailwind CSS.",
    link: "https://webmajstori.vercel.app/projekti/webshop-auto-delova",
    linkLabel: "View project",
    gradient: "from-amber-400 to-orange-600",
  },
  {
    tag: "Web Majstori · Web App · 2026",
    title: "Hair Salon - Online Booking",
    description:
      "A luxury hair salon website with its own booking system, so clients choose a service and a free time slot without calling. Includes a Node.js back end for managing appointments, a price list and a gallery. Built with Next.js, TypeScript and Node.js.",
    link: "https://webmajstori.vercel.app/projekti/frizerski-salon",
    linkLabel: "View project",
    gradient: "from-pink-400 to-rose-600",
  },
  {
    tag: "Web Majstori · Website · 2026",
    title: "Furniture Showroom",
    description:
      "A website with an online catalog organized by category, highlighted promotions (delivery, installment payments), a showroom page, contact details and a map. Built with Next.js, TypeScript and React.",
    link: "https://webmajstori.vercel.app/projekti/salon-namestaja",
    linkLabel: "View project",
    gradient: "from-stone-400 to-stone-600",
  },
  {
    tag: "Web Majstori · Website · 2026",
    title: "Home-Style Restaurant",
    description:
      "A warm, atmospheric restaurant website with a digital menu and prices by category, table reservations with a one-tap call button, a section for celebrations and events, a gallery, opening hours and location. Built with Next.js, TypeScript and React.",
    link: "https://webmajstori.vercel.app/projekti/restoran",
    linkLabel: "View project",
    gradient: "from-red-400 to-orange-500",
  },
  {
    tag: "Web Majstori · Website · 2026",
    title: "Veterinary Clinic & Pet Shop",
    description:
      "A bright, clear website for a veterinary clinic with a pet shop: overview of services, pet shop categories, appointment booking and quick call, team introduction, client testimonials and contact information. Built with Next.js and React.",
    link: "https://webmajstori.vercel.app/projekti/veterinarska-ordinacija",
    linkLabel: "View project",
    gradient: "from-emerald-400 to-teal-600",
  },
  {
    tag: "Freelance · 2021",
    title: "OŠ Živomir Savković - School Website",
    description:
      "Designed and developed a public elementary school website using WordPress and PHP.",
    link: "https://oszivomirsavkovic.edu.rs",
    gradient: "from-sky-400 to-blue-600",
  },
  {
    tag: "Freelance · 2021",
    title: "Restaurant Management Application - Revamp in progress...",
    description:
      "Designed and developed a Java application for managing restaurant operations.",
    gradient: "from-rose-400 to-red-500",
  },
];

export const education = {
  degree: "Bachelor of Engineering, Computer Engineering",
  school:
    "University of Belgrade - School of Electrical and Computer Engineering of Applied Studies",
  years: "2019 - 2022",
  highSchool: {
    degree: "High School Degree",
    school: "Gimnazija Mladenovac",
    years: "2015 - 2019",
  },
  certificates: [
    { name: "The Git & GitHub Bootcamp", link: "https://udemy-certificate.s3.amazonaws.com/image/UC-c9302d57-39fc-44d4-ac76-79152faffc3b.jpg" },
    { name: "Introduction to Cloud Computing on AWS for Beginners", link: "https://udemy-certificate.s3.amazonaws.com/image/UC-f12049c6-f0d8-436b-be7a-4904c0798faa.jpg" },
    { name: "React - The Complete Guide (incl. React Router & Redux)", link: "https://udemy-certificate.s3.amazonaws.com/image/UC-b6cf993c-54ca-4e0e-832c-5db0611caaf3.jpg" },
    { name: "Next.js & React - The Complete Guide", link: "https://udemy-certificate.s3.amazonaws.com/image/UC-51957dad-b5ff-47c8-b65c-1902b0a8f33f.jpg" },
    { name: "JavaScript Unit Testing - The Practical Guide", link: "https://udemy-certificate.s3.amazonaws.com/image/UC-aec2abfe-f331-4c78-9c0e-467d8865fe89.jpg" },
    { name: "Laravel 12 & React", link: "https://udemy-certificate.s3.amazonaws.com/image/UC-d558da61-0e7f-4156-b1b0-4efbc3563f74.jpg" },
    { name: "NodeJS - The Complete Guide (MVC, REST APIs, GraphQL, Deno)" },
  ] as { name: string; link?: string }[],
};

export const languages = [
  { name: "Serbian", level: "Native" },
  { name: "English", level: "Professional working proficiency" },
];

export const contactIntro =
  "Whether you are hiring, looking to collaborate, or want to discuss a project, feel free to reach out through any of the channels below.";

export const contactClosing =
  "Open to frontend and full-stack opportunities, as well as freelance projects through Web Majstori. Let's build something useful together.";

export const aboutParagraphs = [
  "I'm Vojin Krstić, a frontend / full-stack developer from Belgrade, Serbia, with a Bachelor's degree in Computer Engineering and four years of professional experience building modern web applications. My primary stack includes React, Next.js, TypeScript and JavaScript, with Node.js, REST APIs and relational and NoSQL databases on the back end.",

  "In 2026 I co-founded Web Majstori, a web development studio that builds websites, webshops and web applications for small businesses. We manage every project end to end, from gathering requirements and design to development, technical SEO, deployment and post-launch support. Our work includes RA Global, an auto parts webshop with an admin panel, and a barbershop booking app with an AI feature that turns free-text requests into bookings.",

  "Before that, at Vrize, I worked on production web applications across feature development, state management, authentication flows, REST API integration, testing, debugging and performance optimization. I led a passwordless login feature that cut login time by about 25%, built an upsell feature that contributed to a ~15% increase in average order value, and built a Next.js and Electron proof of concept for a marine-industry desktop application.",

  "I enjoy solving practical problems, improving existing systems, and turning ideas into reliable products that people can use. I use AI tools like Claude as part of my daily workflow, and I keep expanding my knowledge across front-end and back-end technologies, testing and modern development tools.",
];

export const funFacts = [
  {
    emoji: "🎮",
    text: "Gaming is how I unwind, especially strategy and team-based games that reward planning and good communication.",
  },
  {
    emoji: "🍳",
    text: "I love cooking and trying new recipes. It's a lot like coding: get the basics right, adjust when something goes wrong, and keep improving.",
  },
  {
    emoji: "🌍",
    text: "I like to travel and discover new places, cultures and ways of thinking.",
  },
  {
    emoji: "🧠",
    text: "I'm always exploring new technologies and building side projects beyond my day-to-day stack.",
  },
  {
    emoji: "🚀",
    text: "My favorite part of the job is taking an idea from the first sketch to a live product that people actually use.",
  },
];

export const funSummary =
  "Curiosity, creativity and continuous learning shape both my life outside of work and the way I build software: stay open to new ideas, keep improving, and enjoy the process.";

export type ChatBlockType =
  | "about"
  | "skills"
  | "projects"
  | "contact"
  | "fun";

export type ChatCategory = {
  id: string;
  buttonLabel: string;
  sectionTitle: string;
  intro: string;
  tags?: string[];
  emoji: string;
  type: ChatBlockType;
};

export const chatCategories: ChatCategory[] = [
  {
    id: "about",
    buttonLabel: "Me",
    sectionTitle: "About Me",
    intro:
      "I'm a frontend / full-stack developer based in Belgrade with four years of professional experience building modern web applications, and the co-founder of Web Majstori.",
    tags: [
      "Frontend Developer",
      "Full-Stack Developer",
      "Co-Founder @ Web Majstori",
      "React",
      "Next.js",
      "Node.js",
      "TypeScript",
    ],
    emoji: "🧑‍💻",
    type: "about",
  },
  {
    id: "projects",
    buttonLabel: "Work",
    sectionTitle: "Experience & Selected Work",
    intro:
      "A selection of professional experience, production features, and client projects:",
    emoji: "💼",
    type: "projects",
  },
  {
    id: "skills",
    buttonLabel: "Skills",
    sectionTitle: "Technical Skills",
    intro:
      "Technologies and tools I use across front-end development, back-end development, testing, and delivery:",
    emoji: "🛠️",
    type: "skills",
  },
  {
    id: "fun",
    buttonLabel: "Beyond Code",
    sectionTitle: "Beyond Code",
    intro:
      "A few things I enjoy outside of software engineering:",
    emoji: "✨",
    type: "fun",
  },
  {
    id: "contact",
    buttonLabel: "Contact",
    sectionTitle: "Get in Touch",
    intro:
      "The easiest ways to reach me:",
    emoji: "✉️",
    type: "contact",
  },
];