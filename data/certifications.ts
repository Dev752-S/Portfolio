export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  verificationUrl?: string;
  icon: string;
  status: "completed" | "in-progress" | "planned";
}

export const certifications: Certification[] = [
  {
    id: "cert-1",
    name: "CompTIA Security+",
    issuer: "CompTIA",
    date: "In Progress",
    icon: "ShieldCheck",
    status: "in-progress",
  },
  {
    id: "cert-2",
    name: "Certified Ethical Hacker (CEH)",
    issuer: "EC-Council",
    date: "Planned",
    icon: "Shield",
    status: "planned",
  },
  {
    id: "cert-3",
    name: "Google Cybersecurity Certificate",
    issuer: "Google",
    date: "Planned",
    icon: "Award",
    status: "planned",
  },
];
