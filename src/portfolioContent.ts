export const profile = {
  name: "Refail Gjeli",
  role: "Senior Software Engineer",
  location: "Tirana, Albania",
  summary:
    "I’ve spent 9+ years building APIs and web applications with Node.js, TypeScript, and React. These days, I also build AI agents and automate workflows.",
  email: "gjelirefail@gmail.com",
  linkedin: "https://www.linkedin.com/in/refail-gjeli-0680a7b4/",
};

export const navigationItems = [
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
];

export const experienceItems = [
  {
    company: "Fullscreen Digital",
    role: "Software Engineer",
    period: "Oct 2020 – Present",
    highlights: [
      "Designed, built, and deployed enterprise applications with NestJS, Next.js, React, and MongoDB.",
      "Built AI agents with the OpenAI Agents SDK and LangChain, including tool calling, agent handoffs, and structured responses.",
      "Prototyped retrieval-augmented and browser-assisted question answering with vector search and Puppeteer.",
      "Scaled high-traffic platforms and maintained CI/CD pipelines across GitLab, Bitbucket, AWS, and Azure.",
      "Partnered with product, design, and QA to ship features and improve application usability.",
    ],
  },
  {
    company: "ARK IT",
    role: "Software Developer",
    period: "Jun 2019 – Oct 2020",
    highlights: [
      "Built REST microservices with Node.js and PHP and web applications with Vue.js.",
      "Worked on a browser-based desktop that combined open-source email, communications, and remote access tools with OpenStack services via Keystone. Tested multiple company products.",
    ],
  },
  {
    company: "WikiSoft Solution",
    role: "Software Developer",
    period: "Oct 2018 – May 2019",
    location: "Tirana, Albania",
    highlights: [
      "Built and maintained PHP, Laravel, and SQL applications and improved workflows based on client requirements.",
    ],
  },
  {
    company: "Planta Laboratory",
    role: "Healthcare Software Contract",
    period: "Apr 2015 – Apr 2018",
    location: "Vlora, Albania",
    highlights: [
      "Designed and built a lab analysis and patient management platform with PHP, Slim, MySQL, JavaScript, jQuery, and Bootstrap.",
    ],
  },
  {
    company: "Helios Med Laborator",
    role: "Web Development Contract",
    period: "Jan 2018 – Mar 2018",
    location: "Fier, Albania",
    highlights: [
      "Maintained a Vue.js website and built a Node.js and MongoDB microservice for meeting management.",
    ],
  },
];

export const skillGroups = [
  { name: "Backend", tools: ["Node.js", "TypeScript", "NestJS", "Express", "Feathers", "REST APIs", "microservices"] },
  { name: "Frontend", tools: ["React", "Next.js", "Vue.js", "Vite", "Tailwind CSS", "JavaScript"] },
  { name: "AI & automation", tools: ["OpenAI Agents SDK", "OpenAI API", "LangChain", "ChatKit", "tool calling", "RAG", "SSE streaming"] },
  { name: "Data & real time", tools: ["MongoDB", "Mongoose", "PostgreSQL", "MySQL", "Redis", "Socket.IO", "vector search"] },
  { name: "Cloud & delivery", tools: ["AWS (EC2, S3)", "Azure", "AKS", "Docker", "Kubernetes", "Nginx", "GitHub Actions", "Bitbucket Pipelines"] },
  { name: "Engineering", tools: ["API optimization", "caching", "load balancing", "clustering", "Git", "CI/CD"] },
];

export const educationItems = [
  "Professional Master’s in Informatics (2015–2017)",
  "Bachelor’s in Computer Science",
];

export const projectItems = [
  {
    name: "Digital energy contracts",
    organization: "ENEL & PPC Energy",
    summary:
      "Built backend services for online and telesales contracts. The services check customer details, validate offers, and send documents for signature. Automated reminders help customers finish incomplete applications.",
    tags: ["Node.js", "React", "Feathers", "PostgreSQL"],
  },
  {
    name: "Shopping centre websites",
    organization: "NEPI Rockcastle",
    summary:
      "Maintained a shared platform for shopping centre websites. I added video banners, synced product details across languages, and helped roll out multi-factor authentication for CMS editors.",
    tags: ["Next.js", "Node.js", "Strapi", "Azure", "Kubernetes"],
  },
  {
    name: "B2B ordering portal",
    organization: "Fildas",
    summary:
      "Worked on the customer portal and admin dashboard for wholesale orders. I improved how customers browse offers and helped staff find orders by customer name and check stock at the right warehouse.",
    tags: ["React", "Node.js", "MongoDB"],
  },
  {
    name: "Smart Email Processor",
    organization: "SEP",
    summary:
      "Worked on a service that turns Microsoft 365 emails into Salesforce tickets. I added parallel processing for OCR requests so the service could read multiple attachments at once and extract customer details.",
    tags: ["Node.js", "Microsoft Graph", "OCR"],
  },
];
