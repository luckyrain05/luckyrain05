export const user = "luckyrain05";
export const profile = {
  name: "Tai Wu",
  github: "https://github.com/" + user,
  linkedin: "https://www.linkedin.com/in/luckyrain05/",
  email: "cw4483@nyu.edu",
};
export type Experience = {
  id: string;
  company: string;
  position: string;
  dates?: string;
  team?: string;
  teamDescription?: string;
  responsibilities?: string[];
  contributions?: string[];
  technologies?: string[];
  links?: { label: string; url: string }[];
};
export const work: Experience[] = [
  {
    id: "google",
    company: "Google",
    position: "Team Match Stage",
    dates: "June 2027 – September 2027",
    teamDescription: "Currently in team matching for a Software Engineer Intern role at Google.",
    links: [{ label: "Company website", url: "https://www.google.com/" }],
  },
  {
    id: "ibm",
    company: "IBM",
    position: "Software Engineer Intern",
    dates: "August 2026 – Present",
    team: "IBM Bob Evaluation",
    contributions: [
      "Raised LLM judge agreement with human ratings from 52% to 98% by filtering poor candidates and structuring evaluation inputs.",
      "Reduced run-to-run benchmark scoring instability from 11% to 5% by splitting the benchmark into stages and containerizing them.",
      "Co-authoring research on using Jev to reduce bias in LLM evaluations of code quality.",
    ],
    technologies: ["Python", "FastAPI", "Docker"],
    links: [{ label: "Company website", url: "https://www.ibm.com/" }],
  },
  {
    id: "barclays",
    company: "Barclays",
    position: "Software Engineer Intern",
    dates: "June 2026 – August 2026",
    team: "Post-Trade Engineering",
    contributions: [
      "Built a reconciliation engine that flagged mismatches across more than 10,000 positions, reduced failed trades by 19%, and saved over 10 hours of manual work per week.",
      "Parallelized independent reporting tasks to eliminate an end-of-day delay that had pushed back the next trading session.",
      "Automated overnight risk calculations, delivering over 94,000 evaluations across $65 billion in exposure.",
    ],
    technologies: ["Python", "PostgreSQL", "Docker", "Kafka", "Spark"],
    links: [{ label: "Company website", url: "https://www.barclays.com/" }],
  },
  {
    id: "new-york-university",
    company: "New York University",
    position: "Undergraduate Researcher",
    dates: "September 2025 – December 2025",
    team: "BaitBlock",
    teamDescription:
      "Co-authored research that found attackers wrote 96% of chat messages in small Kick livestreams. The fine-tuned BERT classifier reached 92% accuracy and a 0.61 F1 score.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "PyTorch", "BERT"],
    links: [{ label: "Company website", url: "https://www.nyu.edu/" }],
  },
  {
    id: "sunway-communication",
    company: "Sunway Communication",
    position: "Software Engineer Intern",
    dates: "June 2025 – August 2025",
    team: "Embedded Software",
    teamDescription:
      "Redesigned the REST API layer for a legacy embedded networking stack, consolidating redundant calls to cut end-to-end latency from 64 ms to 45 ms.",
    technologies: ["C++", "HTTP", "Linux", "WebSocket"],
    links: [{ label: "Company website", url: "https://www.sz-sunway.com/" }],
  },
];
export const education = [
  {
    school: "New York University",
    degree: "BS, Computer Engineering",
    url: "https://www.nyu.edu/",
    description: "Minor in Math and Finance. Expected graduation in December 2027.",
    coursework: {
      "Computer Science": [
        "Algorithm Design & Analysis",
        "Data Structures & Algorithms",
        "Object-Oriented Programming",
        "Operating Systems",
        "x86 Computer Architecture",
      ],
      "Quantitative Finance": [
        "Stochastic Processes for Financial Data Science",
        "Linear and Nonlinear Optimization",
        "Derivatives & Options Markets",
        "Mathematics of Finance",
      ],
    },
  },
];

export const projects = [
  {
    name: "Goober Eats",
    category: "P2P Meal Swipe Marketplace",
    description:
      "Built a peer-to-peer meal swipe marketplace with over 2,000 active users across mobile and web.",
    technologies: ["Expo", "Next.js", "React", "React Native", "Stripe", "Supabase"],
    link: { label: "Project website", url: "https://goobereats.net" },
  },
  {
    name: "Dough",
    category: "AI Personal Finance App",
    description:
      "Led a team of three at the Tech@NYU Hackathon. The project won first place in its track, Best Technical Overall, and Best Use of Claude, which came with $15,000 in Anthropic API credits.",
    technologies: ["Anthropic API", "Next.js", "Plaid", "Prisma", "React"],
    link: { label: "View on Devpost", url: "https://devpost.com/software/dough-axbd64" },
  },
];
