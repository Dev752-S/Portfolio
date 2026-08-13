"use client";

import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/animations/StaggerChildren";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications } from "@/data/certifications";
import {
  Award,
  ShieldCheck,
  Shield,
  ExternalLink,
  Clock,
  Loader2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  ShieldCheck,
  Shield,
  Award,
};

export function CertificationsSection() {
  const hasCompleted = certifications.some((c) => c.status === "completed");

  return (
    <section
      id="certifications"
      className="section bg-card/30"
      aria-label="Certifications"
    >
      <div className="container">
        <ScrollReveal>
          <SectionHeading
            number="06"
            title="Certifications"
            subtitle={
              hasCompleted
                ? "Professional certifications and credentials."
                : "Currently working toward professional certifications."
            }
          />
        </ScrollReveal>

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl">
          {certifications.map((cert) => {
            const Icon = iconMap[cert.icon] || Award;

            return (
              <StaggerItem key={cert.id}>
                <div
                  className={`card p-6 h-full transition-all duration-300 hover:translate-y-[-2px] ${
                    cert.status !== "completed" ? "opacity-80" : ""
                  }`}
                >
                  {/* Icon & Status */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent-subtle">
                      <Icon size={24} className="text-accent" />
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full ${
                        cert.status === "completed"
                          ? "bg-green-500/10 text-green-500 border border-green-500/20"
                          : cert.status === "in-progress"
                            ? "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20"
                            : "bg-accent-subtle text-muted border border-border"
                      }`}
                    >
                      {cert.status === "completed" ? (
                        <ShieldCheck size={10} />
                      ) : cert.status === "in-progress" ? (
                        <Loader2 size={10} />
                      ) : (
                        <Clock size={10} />
                      )}
                      {cert.status === "in-progress"
                        ? "In Progress"
                        : cert.status === "planned"
                          ? "Planned"
                          : "Verified"}
                    </span>
                  </div>

                  {/* Details */}
                  <h3 className="font-semibold text-foreground text-sm mb-1">
                    {cert.name}
                  </h3>
                  <p className="text-xs text-muted mb-1">{cert.issuer}</p>
                  <p className="text-xs font-mono text-accent mb-3">
                    {cert.date}
                  </p>

                  {cert.credentialId && (
                    <p className="text-xs text-muted font-mono mb-3">
                      ID: {cert.credentialId}
                    </p>
                  )}

                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                    >
                      <ExternalLink size={12} />
                      Verify Credential
                    </a>
                  )}
                </div>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
