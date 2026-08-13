"use client";

import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/animations/StaggerChildren";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { securityLabEntries } from "@/data/security-lab";
import { ShieldCheck, Activity, FlaskConical } from "lucide-react";

export function SecurityLabSection() {
  return (
    <section id="security-lab" className="section" aria-label="Security Lab">
      <div className="container">
        <ScrollReveal>
          <SectionHeading
            number="05"
            title="Security Lab"
            subtitle="Hands-on security research, CTF challenges, and experimental projects."
          />
        </ScrollReveal>

        {/* Terminal-style status header */}
        <ScrollReveal delay={0.1}>
          <div className="terminal-card mb-10 max-w-2xl">
            <div className="terminal-header">
              <span className="terminal-dot terminal-dot--red" />
              <span className="terminal-dot terminal-dot--yellow" />
              <span className="terminal-dot terminal-dot--green" />
              <span className="text-xs text-gray-400 ml-2 font-mono">
                security-lab — status
              </span>
            </div>
            <div className="terminal-body">
              <p>
                <span className="terminal-prompt">$ </span>
                system-status --check
              </p>
              <p className="mt-2">
                <span className="terminal-success">✓</span> SYSTEM STATUS:{" "}
                <span className="terminal-success">SECURE</span>
              </p>
              <p>
                <span className="terminal-success">✓</span> LABS:{" "}
                <span className="terminal-success">ACTIVE</span>
              </p>
              <p>
                <span className="terminal-warning">◉</span> RESEARCH:{" "}
                <span className="terminal-warning">ONGOING</span>
              </p>
              <p className="mt-2">
                <span className="terminal-prompt">$ </span>
                <span className="terminal-cursor" aria-hidden="true" />
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Lab entries grid */}
        <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {securityLabEntries.map((entry) => (
            <StaggerItem key={entry.id}>
              <div className="card p-5 h-full group hover:translate-y-[-2px] transition-transform duration-300">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center justify-center w-8 h-8 rounded-md bg-accent-subtle">
                      <FlaskConical size={14} className="text-accent" />
                    </div>
                    <span className="text-[10px] font-mono text-muted uppercase tracking-wider">
                      {entry.category}
                    </span>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full ${
                      entry.status === "active"
                        ? "bg-green-500/10 text-green-500 border border-green-500/20"
                        : entry.status === "ongoing"
                          ? "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20"
                          : "bg-accent-subtle text-accent border border-accent-border"
                    }`}
                  >
                    <Activity size={8} />
                    {entry.status}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-semibold text-foreground text-sm mb-2">
                  {entry.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-secondary leading-relaxed mb-4">
                  {entry.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {entry.technologies.map((tech) => (
                    <span key={tech} className="tag text-[10px]">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Difficulty indicator */}
                <div className="mt-4 pt-3 border-t border-border/50">
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={12} className="text-muted" />
                    <span className="text-[10px] font-mono text-muted capitalize">
                      {entry.difficulty}
                    </span>
                    <div className="flex gap-0.5 ml-auto">
                      {[1, 2, 3].map((level) => (
                        <div
                          key={level}
                          className={`w-4 h-1 rounded-full ${
                            level <=
                            (entry.difficulty === "beginner"
                              ? 1
                              : entry.difficulty === "intermediate"
                                ? 2
                                : 3)
                              ? "bg-accent"
                              : "bg-border"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
