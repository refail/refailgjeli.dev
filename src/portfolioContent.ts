export type ChatTopic = {
  id: string;
  label: string;
  prompt: string;
  answer: string;
};

export type Message = {
  id: string;
  role: "assistant" | "user";
  content: string;
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  summary: string;
};

export type ProjectItem = {
  name: string;
  summary: string;
  note: string;
  tags: string[];
};

export type ServiceItem = {
  title: string;
  summary: string;
};

export type ProfileNote = {
  label: string;
  value: string;
};

export type NavItem = {
  href: string;
  label: string;
};

type TopicReplyMatcher = {
  topicId: ChatTopic["id"];
  keywords: string[];
  priority: number;
};

export const emailAddress = "gjelirefail@gmail.com";
export const linkedinUrl = "https://www.linkedin.com/in/refail-gjeli-0680a7b4/";

export const chatTopics: ChatTopic[] = [
  {
    id: "about",
    label: "/about",
    prompt: "More about Refail",
    answer:
      "I’m Refail Gjeli, a full-stack developer based in Tirana, originally from Fier. I enjoy building simple, clean web products that give end users real value.\n\nMy background spans independent work, agency delivery, and senior full-stack product work across frontend, backend, APIs, and deployment.",
  },
  {
    id: "experience",
    label: "/experience",
    prompt: "Refail's experience",
    answer:
      "I’ve been shipping web products since 2015. My recent path includes senior full-stack work at Fullscreen Digital, software development at Arkit, earlier self-employed product delivery, and private/confidential work that is not easy to show publicly.\n\nThat mix gave me experience with product execution, client-facing delivery, Node.js systems, AI integrations, and hands-on engineering across the stack."
  },
  {
    id: "projects",
    label: "/projects",
    prompt: "Selected projects",
    answer:
      "A few highlights already on the page: Planta Laboratory, Helios Med, and a laboratory CMS I built while working independently.\n\nThis version of the portfolio is designed to turn those highlights into stronger case studies with clearer context, technical decisions, and outcomes.",
  },
  {
    id: "stack",
    label: "/stack",
    prompt: "Tech stack",
    answer:
      "The strongest themes from my previous work are React, Node.js, MongoDB, Express, API integration, cloud deployment, and AI integration work with tools like LangChain, OpenAI, and ChatKit.\n\nI like owning the path from interface polish to backend flows, AI-assisted product features, and the practical work needed to get software deployed well."
  },
  {
    id: "services",
    label: "/services",
    prompt: "How Refail can help",
    answer:
      "I’m best used on product work that needs more than one specialty: clean interfaces, dependable backend flows, API integrations, and cloud-ready delivery.\n\nThe old site summed it up well: custom software, API development, and deployment support that helps a team move from idea to usable product.",
  },
  {
    id: "contact",
    label: "/contact",
    prompt: "Contact Refail",
    answer: `The easiest way to reach me is by email at ${emailAddress}. You can also connect with me on LinkedIn.\n\nIf you want to talk about a product, API integration, or a new build, start there and I’ll take it from there.`,
  },
];

export const experienceItems: ExperienceItem[] = [
  {
    role: "Sr. Full Stack Developer",
    company: "Fullscreen Digital",
    period: "2020 - current",
    summary:
      "Full-stack product work across Node.js, React, MongoDB, and Express, building and maintaining modern software solutions.",
  },
  {
    role: "Full-stack & AI integration work",
    company: "Private and confidential projects",
    period: "Ongoing",
    summary:
      "Additional hands-on work across Node.js services, AI integrations with LangChain, OpenAI, and ChatKit, plus product features that cannot always be shown as public case studies.",
  },
  {
    role: "Software Developer",
    company: "Arkit",
    period: "2019 - 2020",
    summary:
      "Worked across Node.js and PHP projects, including e-learning platforms and government-related applications.",
  },
  {
    role: "Full Stack Developer",
    company: "Self employed",
    period: "2015 - 2018",
    summary:
      "Designed and developed websites and web applications independently, including a sophisticated CMS for a laboratory that specialized in analyses.",
  },
];

export const projectItems: ProjectItem[] = [
  {
    name: "Laboratory CMS",
    summary:
      "A notable independent build: a CMS for a laboratory that specialized in analyses.",
    note:
      "This is the clearest project story carried forward from the previous site and a strong candidate for a fuller case study next.",
    tags: ["Independent work", "CMS", "Laboratory workflows"],
  },
  {
    name: "Planta Laboratory",
    summary:
      "Selected work highlighted on the previous portfolio and carried into this new version as part of the core project set.",
    note:
      "The next improvement here is turning it into a stronger case study with screenshots, decisions, and measurable outcomes.",
    tags: ["Selected work", "Case study next", "Portfolio highlight"],
  },
  {
    name: "Helios Med",
    summary:
      "Another featured project from the previous portfolio that represents the kind of product work I want to present more deeply.",
    note:
      "For now it establishes range; the next pass can add the project story, stack details, and delivery impact.",
    tags: ["Selected work", "Portfolio highlight", "Case study next"],
  },
];

export const serviceItems: ServiceItem[] = [
  {
    title: "Custom software delivery",
    summary:
      "Building clean, dependable product experiences that help a team move from idea to something real and useful.",
  },
  {
    title: "API integration and backend flows",
    summary:
      "Connecting systems well, shaping practical integrations, and making data move cleanly between products.",
  },
  {
    title: "AI product integrations",
    summary:
      "Adding useful AI features with tools like LangChain, OpenAI, and ChatKit while keeping the product experience practical and understandable.",
  },
  {
    title: "Cloud-ready shipping",
    summary:
      "Supporting deployment and architecture decisions so the product works not just in development, but in the environment it needs to live in.",
  },
];

export const profileNotes: ProfileNote[] = [
  {
    label: "Base",
    value: "Tirana, Albania",
  },
  {
    label: "Education",
    value: "Bachelor in Computer Science, Master in Informatics",
  },
  {
    label: "Focus",
    value: "Interfaces, APIs, AI integrations, and deployment",
  },
];

export const navigationItems: NavItem[] = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

const topicReplyMatchers: TopicReplyMatcher[] = [
  {
    topicId: "about",
    keywords: ["/about", "about", "about yourself", "tell me about yourself", "who are you", "introduce yourself"],
    priority: 1,
  },
  {
    topicId: "experience",
    keywords: ["/experience", "experience", "your experience", "resume", "background", "career"],
    priority: 2,
  },
  {
    topicId: "stack",
    keywords: ["/stack", "stack", "tech", "react", "node", "api", "cloud"],
    priority: 4,
  },
  {
    topicId: "services",
    keywords: ["/services", "services", "help", "service", "hire", "build"],
    priority: 5,
  },
  {
    topicId: "projects",
    keywords: ["/projects", "projects", "project", "portfolio", "case study", "show me"],
    priority: 3,
  },
  {
    topicId: "contact",
    keywords: ["/contact", "contact", "email", "linkedin", "reach"],
    priority: 6,
  },
];

const commandDisplayPrompts = new Map(
  chatTopics.map((topic) => [topic.label.toLowerCase(), topic.prompt]),
);

export const initialMessage: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Use the command buttons below or type /about, /experience, /projects, /stack, /services, or /contact. This is a curated portfolio conversation, grounded in real projects rather than a generic AI demo.",
};

const fallbackReply =
  "This portfolio is still a curated local experience rather than a live backend assistant, but I can still point you in the right direction. Try /about, /experience, /projects, /stack, /services, or /contact, or scroll through the sections below for the full picture.";

export function createMessage(role: Message["role"], content: string): Message {
  return {
    id: crypto.randomUUID(),
    role,
    content,
  };
}

function getTopicById(topicId: ChatTopic["id"]): ChatTopic {
  const topic = chatTopics.find((item) => item.id === topicId);

  if (!topic) {
    throw new Error(`Unknown topic id: ${topicId}`);
  }

  return topic;
}

export function getDisplayPrompt(input: string) {
  return commandDisplayPrompts.get(input.trim().toLowerCase()) ?? input;
}

export function buildReply(input: string) {
  const normalized = input.toLowerCase();
  const matchedTopic = topicReplyMatchers
    .map((matcher) => ({
      ...matcher,
      score: matcher.keywords.filter((keyword) => normalized.includes(keyword)).length,
    }))
    .filter((matcher) => matcher.score > 0)
    .sort((left, right) => {
      if (right.score !== left.score) {
        return right.score - left.score;
      }

      return right.priority - left.priority;
    })[0];

  return matchedTopic ? getTopicById(matchedTopic.topicId).answer : fallbackReply;
}
