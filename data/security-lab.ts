export interface SecurityLabEntry {
  id: string;
  title: string;
  category: "ctf" | "owasp" | "network" | "research" | "tools" | "coding";
  description: string;
  technologies: string[];
  status: "active" | "completed" | "ongoing";
  difficulty: "beginner" | "intermediate" | "advanced";
}

export const securityLabEntries: SecurityLabEntry[] = [
  {
    id: "owasp-top10",
    title: "OWASP Top 10 Lab",
    category: "owasp",
    description:
      "Hands-on exploration of the OWASP Top 10 web application security risks. Testing and understanding injection, broken authentication, XSS, and other critical vulnerabilities in controlled environments.",
    technologies: ["Burp Suite", "Python", "OWASP ZAP", "Docker"],
    status: "ongoing",
    difficulty: "intermediate",
  },
  {
    id: "ctf-web",
    title: "Web Exploitation CTFs",
    category: "ctf",
    description:
      "Capture-the-flag challenges focused on web application vulnerabilities. Practicing SQL injection, XSS, CSRF, SSRF, and other web-based attack vectors on authorized platforms.",
    technologies: ["Burp Suite", "Python", "JavaScript", "Linux"],
    status: "active",
    difficulty: "intermediate",
  },
  {
    id: "network-analysis",
    title: "Network Traffic Analysis",
    category: "network",
    description:
      "Analyzing network packets to understand protocols, detect anomalies, and identify potential security threats. Using Wireshark and tcpdump for deep packet inspection.",
    technologies: ["Wireshark", "tcpdump", "Nmap", "Python"],
    status: "ongoing",
    difficulty: "intermediate",
  },
  {
    id: "secure-coding",
    title: "Secure Coding Practices",
    category: "coding",
    description:
      "Implementing and studying secure coding patterns. Building applications with input validation, output encoding, authentication best practices, and security-conscious error handling.",
    technologies: ["TypeScript", "Node.js", "Python", "OWASP"],
    status: "active",
    difficulty: "beginner",
  },
  {
    id: "linux-security",
    title: "Linux Security Hardening",
    category: "research",
    description:
      "Exploring Linux security configurations, firewall rules, user permissions, and system hardening techniques. Setting up secure development and testing environments.",
    technologies: ["Linux", "iptables", "SSH", "Bash"],
    status: "ongoing",
    difficulty: "intermediate",
  },
  {
    id: "nmap-recon",
    title: "Network Reconnaissance",
    category: "tools",
    description:
      "Learning and practicing network reconnaissance techniques using Nmap, including port scanning, service detection, and OS fingerprinting in authorized lab environments.",
    technologies: ["Nmap", "Python", "Linux", "Wireshark"],
    status: "active",
    difficulty: "beginner",
  },
];

export const labCategories = [
  { id: "all", label: "All Labs" },
  { id: "ctf", label: "CTF / Labs" },
  { id: "owasp", label: "OWASP" },
  { id: "network", label: "Network" },
  { id: "research", label: "Research" },
  { id: "tools", label: "Tools" },
  { id: "coding", label: "Secure Coding" },
] as const;
