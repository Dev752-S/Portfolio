export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  category: "fullstack" | "cybersecurity" | "web" | "iot" | "other";
  featured: boolean;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl: string;
  caseStudy: {
    overview: string;
    problem: string;
    solution: string;
    architecture: string;
    securityConsiderations: string;
    challenges: string;
    results: string;
    lessonsLearned: string;
  };
}

export const projects: Project[] = [
  {
    slug: "encrypted-p2p-chat",
    title: "Encrypted-P2P-Chat",
    description:
      "End-to-end encrypted messaging app implementing the Signal Protocol (Double Ratchet + X3DH) with WebAuthn/passkey authentication.",
    longDescription:
      "Encrypted-P2P-Chat is a full-stack end-to-end encrypted messaging application implementing the Signal Protocol (Double Ratchet + X3DH key exchange) with WebAuthn/passkey authentication, providing forward secrecy and break-in recovery with out-of-order message handling.",
    category: "cybersecurity",
    featured: true,
    technologies: [
      "Signal Protocol",
      "Double Ratchet",
      "X3DH",
      "WebAuthn",
      "TypeScript",
      "Node.js",
      "React",
    ],
    githubUrl: "https://github.com/Dev752-S/Encrypted-P2P-Chat",
    imageUrl: "/images/projects/neuro-lms.png",
    caseStudy: {
      overview:
        "An end-to-end encrypted messaging application implementing modern cryptographic protocols for ultra-secure peer-to-peer communication.",
      problem:
        "Standard messaging platforms often rely on server-side decryption or weak session keys vulnerable to man-in-the-middle attacks and key compromise.",
      solution:
        "Implemented the Signal Protocol with Double Ratchet algorithm and X3DH key exchange combined with WebAuthn/passkey biometric authentication.",
      architecture:
        "Client-side zero-knowledge encryption with out-of-order message reordering, ephemeral session keys, and WebAuthn hardware security.",
      securityConsiderations:
        "Forward secrecy, break-in recovery, zero server knowledge of plaintext payload, hardware token passkey protection.",
      challenges:
        "Handling out-of-order message arrival over async WebSocket connections while maintaining Double Ratchet state coherence.",
      results:
        "Delivered a resilient P2P messaging engine with cryptographic proof of forward secrecy and biometric hardware authentication.",
      lessonsLearned:
        "Cryptographic state machine design requires robust handling of dropped or re-ordered packets to guarantee unbroken session ratcheting.",
    },
  },

  {
    slug: "neuro-lms",
    title: "NeuroLMS",
    description:
      "A learning management system with intelligent course delivery, progress tracking, and secure authentication.",
    longDescription:
      "NeuroLMS is a full-stack learning management system designed for modern education. It features intelligent course organization, real-time progress tracking, and a secure authentication system built with security best practices.",
    category: "fullstack",
    featured: true,
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Node.js",
      "Tailwind CSS",
      "PostgreSQL",
    ],
    githubUrl: "https://github.com/sdhevatamil/neuro-lms",
    imageUrl: "/images/projects/neuro-lms.png",
    caseStudy: {
      overview:
        "A comprehensive learning management system built to demonstrate full-stack development capabilities with a strong focus on security and user experience.",
      problem:
        "Traditional LMS platforms often lack modern UI/UX and have significant security vulnerabilities in their authentication and data handling systems.",
      solution:
        "Built a modern, responsive LMS with secure authentication, role-based access control, and encrypted data storage. Implemented input validation on both client and server sides.",
      architecture:
        "Next.js App Router for the frontend with server-side rendering, RESTful API routes for backend logic, and PostgreSQL for persistent storage. Authentication uses secure session management with httpOnly cookies.",
      securityConsiderations:
        "Implemented OWASP Top 10 protections including SQL injection prevention via parameterized queries, XSS protection through output encoding, CSRF tokens, secure session management, and rate limiting on authentication endpoints.",
      challenges:
        "Balancing real-time features with security constraints. Implementing efficient course content delivery while maintaining strict access controls.",
      results:
        "Successfully delivered a functional LMS with zero known security vulnerabilities. The platform handles course creation, enrollment, progress tracking, and secure assessments.",
      lessonsLearned:
        "Security should be designed into the architecture from day one, not bolted on afterward. Server-side validation is non-negotiable even with client-side checks.",
    },
  },
  {
    slug: "wifi-defender",
    title: "WiFi Defender",
    description:
      "A network security tool for monitoring and analyzing WiFi traffic to detect potential threats and vulnerabilities.",
    longDescription:
      "WiFi Defender is a network security monitoring tool that analyzes wireless network traffic to identify potential threats, rogue access points, and security misconfigurations. Built with Python and featuring a web-based dashboard.",
    category: "cybersecurity",
    featured: true,
    technologies: ["Python", "Scapy", "Flask", "JavaScript", "Linux", "Wireshark"],
    githubUrl: "https://github.com/sdhevatamil/wifi-defender",
    imageUrl: "/images/projects/wifi-defender.png",
    caseStudy: {
      overview:
        "A wireless network security tool designed for educational purposes and authorized network assessments.",
      problem:
        "Wireless networks are vulnerable to various attacks including rogue access points, deauthentication attacks, and man-in-the-middle attacks. Existing tools can be complex for learning purposes.",
      solution:
        "Created an accessible tool that monitors WiFi traffic, detects anomalies, and provides clear alerts through a web dashboard. Designed for authorized use only in educational and penetration testing contexts.",
      architecture:
        "Python backend using Scapy for packet analysis, Flask for the API layer, and a JavaScript frontend for real-time dashboard visualization. Uses Linux wireless tools for monitor mode operations.",
      securityConsiderations:
        "This tool is designed for authorized security testing only. It includes safeguards against misuse and clear documentation about responsible usage. No sensitive network data is stored permanently.",
      challenges:
        "Working with raw network packets requires careful handling of binary data. Cross-platform wireless interface management was complex. Ensuring the tool itself doesn't introduce vulnerabilities.",
      results:
        "Successfully detects common wireless threats in controlled environments. Useful as a learning tool for understanding WiFi security concepts.",
      lessonsLearned:
        "Network security tools require careful ethical considerations. Always obtain proper authorization before testing. Documentation and responsible disclosure are critical.",
    },
  },
  {
    slug: "sdhevatamil-portfolio",
    title: "Developer Portfolio",
    description:
      "This portfolio website — built with security-first architecture, editorial design, and modern web technologies.",
    longDescription:
      "A production-quality developer portfolio featuring editorial design, blueprint aesthetics, comprehensive security headers, and accessible, performant architecture. Built to showcase cybersecurity and development expertise.",
    category: "web",
    featured: true,
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Framer Motion",
    ],
    githubUrl: "https://github.com/sdhevatamil/portfolio",
    liveUrl: "https://sdhevatamil.example.com",
    imageUrl: "/images/projects/portfolio.png",
    caseStudy: {
      overview:
        "A personal portfolio website that demonstrates both development skills and security awareness through its implementation.",
      problem:
        "Most developer portfolios focus solely on visual design while neglecting security, accessibility, and performance. As a cybersecurity-focused developer, the portfolio itself should exemplify best practices.",
      solution:
        "Built a portfolio with production-grade security headers, input validation, rate limiting, and accessibility features while maintaining a premium editorial design aesthetic.",
      architecture:
        "Next.js App Router with server components for optimal performance, API routes for the contact form with server-side validation, and middleware for security headers.",
      securityConsiderations:
        "Content Security Policy, HSTS, X-Content-Type-Options, rate limiting on API routes, honeypot spam protection, input sanitization, and output encoding.",
      challenges:
        "Balancing a rich visual design with strict Content Security Policy. Creating smooth animations that respect prefers-reduced-motion. Ensuring the blueprint grid background works in both themes.",
      results:
        "A portfolio that scores well on Lighthouse for performance, accessibility, best practices, and SEO. Security headers are properly configured and validated.",
      lessonsLearned:
        "Even a static portfolio benefits from security headers. CSP must be carefully tuned to the actual resources used. Accessibility and security are complementary, not competing concerns.",
    },
  },
  {
    slug: "secure-chat",
    title: "Secure Chat App",
    description:
      "An end-to-end encrypted messaging application focusing on privacy and secure communication.",
    longDescription:
      "A real-time chat application implementing end-to-end encryption, secure key exchange, and privacy-preserving communication protocols. Built as a study project in applied cryptography.",
    category: "cybersecurity",
    featured: false,
    technologies: [
      "Node.js",
      "WebSocket",
      "React",
      "Crypto API",
      "TypeScript",
    ],
    githubUrl: "https://github.com/sdhevatamil/secure-chat",
    imageUrl: "/images/projects/secure-chat.png",
    caseStudy: {
      overview:
        "A messaging application exploring practical implementation of cryptographic protocols for secure communication.",
      problem:
        "Understanding encryption in theory is different from implementing it securely. This project bridges the gap between academic cryptography and practical application.",
      solution:
        "Implemented AES-256-GCM for message encryption, Diffie-Hellman key exchange, and WebSocket transport with TLS. Messages are encrypted client-side before transmission.",
      architecture:
        "React frontend with Web Crypto API for client-side encryption. Node.js WebSocket server for message relay. No plaintext messages are stored on the server.",
      securityConsiderations:
        "Key generation uses cryptographically secure random sources. Messages are encrypted before leaving the client. Server acts only as an encrypted relay. No message persistence on the server.",
      challenges:
        "Implementing proper key exchange in a browser environment. Handling key rotation and forward secrecy. Managing crypto operations asynchronously without blocking the UI.",
      results:
        "Functional encrypted chat with secure key exchange. Demonstrates understanding of applied cryptography concepts.",
      lessonsLearned:
        "Cryptography implementation requires extreme care — small mistakes can completely compromise security. Using well-tested libraries is preferable to rolling custom crypto.",
    },
  },
  {
    slug: "network-scanner",
    title: "Network Scanner",
    description:
      "A Python-based network reconnaissance tool for authorized security assessments and network mapping.",
    longDescription:
      "A network scanning and reconnaissance tool built in Python for authorized security testing. Features port scanning, service detection, and basic vulnerability identification with clear reporting.",
    category: "cybersecurity",
    featured: false,
    technologies: ["Python", "Nmap", "Scapy", "Linux", "Shell Scripting"],
    githubUrl: "https://github.com/sdhevatamil/network-scanner",
    imageUrl: "/images/projects/network-scanner.png",
    caseStudy: {
      overview:
        "A network scanning tool built for educational purposes and authorized penetration testing exercises.",
      problem:
        "Learning network security requires hands-on experience with reconnaissance tools. Building one from scratch deepens understanding of networking protocols.",
      solution:
        "Built a modular Python scanner with TCP/UDP port scanning, service banner grabbing, and basic vulnerability checks. Generates structured reports for analysis.",
      architecture:
        "Python CLI application with modular architecture. Uses raw sockets and Scapy for packet crafting. Nmap integration for advanced scanning. Output in JSON and HTML formats.",
      securityConsiderations:
        "Designed for authorized use only. Includes rate limiting to avoid network disruption. Clear warnings and consent checks before scanning. No exploitation capabilities — reconnaissance only.",
      challenges:
        "Handling various network conditions and timeouts gracefully. Parsing diverse service banners. Avoiding false positives in vulnerability identification.",
      results:
        "Effective learning tool for understanding network reconnaissance. Successfully identifies common services and known vulnerabilities in lab environments.",
      lessonsLearned:
        "Network scanning requires careful rate management and proper authorization. Understanding protocols at the packet level is invaluable for security work.",
    },
  },
];

export const projectCategories = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full Stack" },
  { id: "cybersecurity", label: "Cybersecurity" },
  { id: "web", label: "Web" },
  { id: "iot", label: "IoT" },
  { id: "other", label: "Other" },
] as const;
