"use client";

import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experienceItems } from "@/data/experience";
import {
  GraduationCap,
  Trophy,
  BookOpen,
  Code,
  Shield,
  Terminal,
  Briefcase,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  GraduationCap,
  Trophy,
  BookOpen,
  Code,
  Shield,
  Terminal,
  Briefcase,
};

export function ExperienceTimeline() {
  return (
    <section id="experience" className="section bg-card/30" aria-label="Experience and education">
      <div className="container">
        <ScrollReveal>
          <SectionHeading
            number="04"
            title="Experience & Education"
            subtitle="My journey through education, training, and hands-on project work."
          />
        </ScrollReveal>

        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[2px] bg-border md:transform md:-translate-x-1/2"
            aria-hidden="true"
          />

          {/* Timeline items */}
          <div className="space-y-10">
            {experienceItems.map((item, index) => {
              const Icon = iconMap[item.icon] || Briefcase;
              const isLeft = index % 2 === 0;

              return (
                <ScrollReveal
                  key={item.id}
                  delay={index * 0.1}
                  direction={isLeft ? "left" : "right"}
                >
                  <div
                    className={`relative flex items-start gap-6 md:gap-0 ${
                      isLeft ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Timeline dot */}
                    <div
                      className="absolute left-5 md:left-1/2 w-3 h-3 rounded-full bg-accent border-[3px] border-background shadow-sm md:transform md:-translate-x-1/2 z-10 mt-5"
                      aria-hidden="true"
                    />

                    {/* Content card */}
                    <div
                      className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                        isLeft ? "md:pr-4" : "md:pl-4"
                      }`}
                    >
                      <div className="card p-5">
                        {/* Header */}
                        <div className="flex items-start gap-3 mb-3">
                          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-accent-subtle flex-shrink-0">
                            <Icon size={16} className="text-accent" />
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-semibold text-foreground text-sm leading-snug">
                              {item.title}
                            </h3>
                            <p className="text-xs text-muted">
                              {item.organization}
                            </p>
                          </div>
                        </div>

                        {/* Date */}
                        <p className="text-xs font-mono text-accent mb-3">
                          {item.date}
                        </p>

                        {/* Description */}
                        <p className="text-sm text-secondary leading-relaxed mb-3">
                          {item.description}
                        </p>

                        {/* Technologies */}
                        {item.technologies && (
                          <div className="flex flex-wrap gap-1.5">
                            {item.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="tag text-[10px]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
