"use client";

import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { personalInfo } from "@/data/personal";
import GradientText from "@/components/ui/GradientText";
import { User, ArrowRight } from "lucide-react";


export function AboutSkillsSection() {
  return (
    <section id="about" className="section" aria-label="About me">
      <div className="container">
        {/* About Me Card */}
        <div className="mb-12">
          <ScrollReveal>
            <div className="card p-8 h-full">
              <div className="flex items-center gap-3 mb-6">
                <User size={20} className="text-accent" />
                <h2 className="text-lg font-bold text-foreground uppercase tracking-wide">
                  About Me
                </h2>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold font-mono tracking-tight mb-4">
                <GradientText
                  colors={["#2563eb", "#60efff", "#2563eb", "#60efff", "#2563eb"]}
                  animationSpeed={4}
                  showBorder={false}
                >
                  {personalInfo.roleTitle}
                </GradientText>
              </h3>

              <div className="space-y-4 mb-6">
                <p className="text-body text-base sm:text-lg leading-relaxed text-secondary">
                  {personalInfo.bio}
                </p>
                <p className="text-body text-base sm:text-lg leading-relaxed text-secondary">
                  {personalInfo.shortBio}
                </p>
              </div>

              <a href="#experience" className="btn-secondary">
                MORE ABOUT ME
                <ArrowRight size={16} />
              </a>
            </div>
          </ScrollReveal>
        </div>

        {/* Stats Bar */}
        <ScrollReveal delay={0.1}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Object.entries(personalInfo.stats).map(([key, value]) => (
              <div
                key={key}
                className="card p-5 text-center"
              >
                <p className="text-2xl md:text-3xl font-bold text-accent mb-1">
                  {value}
                </p>
                <p className="text-xs font-medium text-muted uppercase tracking-wider">
                  {key.replace(/([A-Z])/g, " $1").trim()}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

