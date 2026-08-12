export interface ExperienceItem {
  id: string;
  type: "education" | "internship" | "training" | "hackathon" | "project" | "achievement";
  title: string;
  organization: string;
  date: string;
  description: string;
  technologies?: string[];
  icon: string;
}

export const experienceItems: ExperienceItem[] = [
  {
    id: "btech",
    type: "education",
    title: "B.Tech in Computer Science",
    organization: "University Name",
    date: "2024 – Present",
    description:
      "Pursuing a Bachelor's degree in Computer Science with a focus on cybersecurity and software engineering. Coursework includes data structures, algorithms, networking, operating systems, and information security.",
    technologies: ["Python", "Java", "SQL", "Linux"],
    icon: "GraduationCap",
  },
  {
    id: "hackathon-1",
    type: "hackathon",
    title: "Cybersecurity Hackathon",
    organization: "University CTF Club",
    date: "2025",
    description:
      "Participated in a university-level capture-the-flag competition. Solved challenges in web exploitation, cryptography, and network forensics. Gained practical experience in security testing methodologies.",
    technologies: ["Python", "Linux", "Wireshark", "Burp Suite"],
    icon: "Trophy",
  },
  {
    id: "training-1",
    type: "training",
    title: "Web Security Fundamentals",
    organization: "Self-Directed Learning",
    date: "2024 – Present",
    description:
      "Completed extensive self-study in web application security including OWASP Top 10, secure coding practices, and vulnerability assessment. Practiced on legal platforms like TryHackMe and HackTheBox.",
    technologies: ["OWASP", "Burp Suite", "Nmap", "Python"],
    icon: "BookOpen",
  },
  {
    id: "project-neurolms",
    type: "project",
    title: "NeuroLMS Development",
    organization: "Personal Project",
    date: "2025",
    description:
      "Designed and built a full-stack learning management system with secure authentication, role-based access control, and modern UI. Applied security best practices throughout the development lifecycle.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Node.js"],
    icon: "Code",
  },
  {
    id: "project-wifi",
    type: "project",
    title: "WiFi Defender",
    organization: "Security Research Project",
    date: "2025",
    description:
      "Developed a wireless network security monitoring tool for authorized security assessments. Implemented packet analysis, anomaly detection, and a real-time dashboard.",
    technologies: ["Python", "Scapy", "Flask", "Linux"],
    icon: "Shield",
  },
  {
    id: "training-linux",
    type: "training",
    title: "Linux System Administration",
    organization: "Self-Directed Learning",
    date: "2024",
    description:
      "Developed proficiency in Linux system administration, shell scripting, and command-line tools. Set up and managed development and security testing environments.",
    technologies: ["Linux", "Bash", "Docker", "Git"],
    icon: "Terminal",
  },
];
