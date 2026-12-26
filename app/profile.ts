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
    links: [{ label: "Company website", url: "https://cloud.google.com/" }],
  },
  {
    id: "ibm",
    company: "IBM",
    position: "Software Engineer Intern",
    links: [{ label: "Company website", url: "https://www.ibm.com/" }],
  },
  {
    id: "barclays",
    company: "Barclays",
    position: "Software Engineer Intern",
    links: [{ label: "Company website", url: "https://www.barclays.com/" }],
  },
  {
    id: "new-york-university",
    company: "New York University",
    position: "Undergraduate Researcher",
    links: [{ label: "Company website", url: "https://www.nyu.edu/" }],
  },
  {
    id: "sunway-communication",
    company: "Sunway Communication",
    position: "Software Engineer Intern",
    links: [{ label: "Company website", url: "https://www.sz-sunway.com/" }],
  },
];
export const education = [
  ["New York University", "BS, Computer Engineering", "https://www.nyu.edu/"],
];
