"use client";

import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/animations/StaggerChildren";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillCategories } from "@/data/skills";
import {
  Globe,
  Shield,
  Network,
  Code,
  Terminal,
  FileCode,
  Palette,
  Braces,
  FileType,
  Atom,
  SquareStack,
  Server,
  ShieldAlert,
  Lock,
  ShieldCheck,
  Bug,
  SearchCheck,
  Cable,
  Activity,
  Radar,
  Database,
  GitBranch,
  Container,
  TerminalSquare,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Globe,
  Shield,
  Network,
  Code,
  Terminal,
  FileCode,
  Palette,
  Braces,
  FileType,
  Atom,
  SquareStack,
  Server,
  ShieldAlert,
  Lock,
  ShieldCheck,
  Bug,
  SearchCheck,
  Cable,
  Activity,
  Radar,
  Database,
  GitBranch,
  Container,
  TerminalSquare,
};

export function SkillsSection() {
  return (
    <section id="skills" className="section bg-card/30" aria-label="Skills and expertise">
      <div className="container">
        <ScrollReveal>
          <SectionHeading
            number="02"
            title="Skills & Expertise"
            subtitle="Technologies and tools I work with to build secure, performant applications."
          />
        </ScrollReveal>

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => {
            const CategoryIcon = iconMap[category.icon] || Code;

            return (
              <StaggerItem key={category.id}>
                <div className="card p-6 h-full group hover:translate-y-[-2px] transition-transform duration-300">
                  {/* Category header */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-accent-subtle transition-colors duration-300 group-hover:bg-accent/10">
                      <CategoryIcon
                        size={20}
                        className="text-accent"
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-sm">
                        {category.title}
                      </h3>
                      <p className="text-xs text-muted">
                        {category.skills.length} skills
                      </p>
                    </div>
                  </div>

                  {/* Skills grid */}
                  <div className="grid grid-cols-2 gap-2">
                    {category.skills.map((skill) => {
                      const SkillIcon = iconMap[skill.icon] || Code;
                      return (
                        <div
                          key={skill.name}
                          className="flex items-center gap-2 px-3 py-2 rounded-md bg-background/50 border border-border/50 text-sm text-secondary transition-all duration-200 hover:border-accent-light hover:text-foreground"
                        >
                          <SkillIcon size={14} className="text-accent/60 flex-shrink-0" />
                          <span className="truncate">{skill.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
