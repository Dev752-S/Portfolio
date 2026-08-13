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
    id: "internship-cyberwolf",
    type: "internship",
    title: "Cyber Security Intern",
    organization: "Cyber Wolf",
    date: "Jul 2026 – Present",
    description:
      "Performed vulnerability assessments and basic penetration testing on web applications. Analysed security findings, prepared technical reports with remediation recommendations, and worked with OWASP Top 10, network security, and threat analysis.",
    technologies: ["VAPT", "OWASP Top 10", "Network Security", "Threat Analysis", "Linux"],
    icon: "Shield",
  },
  {
    id: "be-cse",
    type: "education",
    title: "B.E. CSE (Cyber Security)",
    organization: "Tiruvannamalai",
    date: "Sept 2023 – Present",
    description:
      "Pursuing Bachelor of Engineering in Computer Science (Cyber Security) with a CGPA of 8.0. Focused on Security Analysis, Threat Detection, Vulnerability Assessment, and secure software development.",
    technologies: ["Cybersecurity", "Network Security", "VAPT", "Linux", "Python"],
    icon: "GraduationCap",
  },
  {
    id: "project-p2p-chat",
    type: "project",
    title: "Encrypted-P2P-Chat",
    organization: "Personal Project",
    date: "2025",
    description:
      "Built a full-stack end-to-end encrypted messaging application implementing the Signal Protocol (Double Ratchet + X3DH key exchange) with WebAuthn/passkey authentication, providing forward secrecy and break-in recovery.",
    technologies: ["Signal Protocol", "Double Ratchet", "X3DH", "WebAuthn", "TypeScript"],
    icon: "Lock",
  },
  {
    id: "rv-school",
    type: "education",
    title: "Higher Secondary (Mathematics & Biology)",
    organization: "R.V Higher Secondary School, Naripalli",
    date: "Jun 2016 – Apr 2023",
    description:
      "Completed Higher Secondary Education focusing on Mathematics & Biology. Relevant subjects included Calculus, Algebra, Statistics, and Biology with a strong foundation in advanced problem-solving.",
    technologies: ["Calculus", "Algebra", "Statistics", "Biology"],
    icon: "BookOpen",
  },
  {
    id: "training-web-sec",
    type: "training",
    title: "Vulnerability Assessment & Web Security",
    organization: "Practical Learning & Security Tools",
    date: "2024 – Present",
    description:
      "Extensive practical study in vulnerability assessment, web application security (VAPT), network security monitoring, and incident investigation.",
    technologies: ["OWASP Top 10", "Burp Suite", "Nmap", "Wireshark", "Linux"],
    icon: "Terminal",
  },
];

