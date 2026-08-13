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
    id: "gcp-cert",
    name: "Google Cloud Platform (GCP)",
    issuer: "Google Cloud",
    date: "Completed",
    icon: "Award",
    status: "completed",
  },
  {
    id: "uiux-cert",
    name: "UI/UX Design Certificate",
    issuer: "Design & UX Certification",
    date: "Completed",
    icon: "ShieldCheck",
    status: "completed",
  },
];

