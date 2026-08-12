export interface Skill {
  name: string;
  icon: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "web-development",
    title: "Web Development",
    description: "Building modern, responsive web applications",
    icon: "Globe",
    skills: [
      { name: "HTML", icon: "FileCode" },
      { name: "CSS", icon: "Palette" },
      { name: "JavaScript", icon: "Braces" },
      { name: "TypeScript", icon: "FileType" },
      { name: "React", icon: "Atom" },
      { name: "Next.js", icon: "SquareStack" },
      { name: "Node.js", icon: "Server" },
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    description: "Securing applications and infrastructure",
    icon: "Shield",
    skills: [
      { name: "OWASP", icon: "ShieldAlert" },
      { name: "Web Security", icon: "Lock" },
      { name: "Secure Coding", icon: "ShieldCheck" },
      { name: "Vulnerability Assessment", icon: "Bug" },
      { name: "Security Testing", icon: "SearchCheck" },
    ],
  },
  {
    id: "networking",
    title: "Networking",
    description: "Understanding and securing network infrastructure",
    icon: "Network",
    skills: [
      { name: "TCP/IP", icon: "Cable" },
      { name: "DNS", icon: "Globe" },
      { name: "HTTP/HTTPS", icon: "Lock" },
      { name: "Network Security", icon: "ShieldCheck" },
      { name: "Wireshark", icon: "Activity" },
      { name: "Nmap", icon: "Radar" },
    ],
  },
  {
    id: "programming",
    title: "Programming",
    description: "Writing clean, efficient, and secure code",
    icon: "Code",
    skills: [
      { name: "Python", icon: "FileCode" },
      { name: "JavaScript", icon: "Braces" },
      { name: "TypeScript", icon: "FileType" },
      { name: "SQL", icon: "Database" },
    ],
  },
  {
    id: "systems",
    title: "Systems & Tools",
    description: "Development and security tooling",
    icon: "Terminal",
    skills: [
      { name: "Linux", icon: "Terminal" },
      { name: "Git", icon: "GitBranch" },
      { name: "Docker", icon: "Container" },
      { name: "Shell Scripting", icon: "TerminalSquare" },
      { name: "Burp Suite", icon: "Bug" },
    ],
  },
];
