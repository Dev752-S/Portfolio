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
    description: "Building responsive and modern websites",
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
    title: "Cyber Security",
    description: "Secure applications and system hardening",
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
    title: "Network Security",
    description: "Protecting networks and infrastructures",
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
    id: "pentesting",
    title: "Penetration Testing",
    description: "Finding and fixing security flaws",
    icon: "Terminal",
    skills: [
      { name: "Burp Suite", icon: "Bug" },
      { name: "Nmap", icon: "Radar" },
      { name: "Metasploit", icon: "Terminal" },
      { name: "SQLMap", icon: "Database" },
    ],
  },
  {
    id: "programming",
    title: "Secure Coding",
    description: "Writing clean and secure code",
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
    title: "Linux & Scripting",
    description: "Automation and system management",
    icon: "Terminal",
    skills: [
      { name: "Linux", icon: "Terminal" },
      { name: "Git", icon: "GitBranch" },
      { name: "Docker", icon: "Container" },
      { name: "Shell Scripting", icon: "TerminalSquare" },
      { name: "Bash", icon: "Terminal" },
    ],
  },
];

