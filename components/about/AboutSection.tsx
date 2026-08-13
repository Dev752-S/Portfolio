"use client";

import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personalInfo } from "@/data/personal";
import GradientText from "@/components/ui/GradientText";
import {
  GraduationCap,
  Target,
  Shield,
  Code,
  BookOpen,
} from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="section" aria-label="About me">
      <div className="container">
        <ScrollReveal>
          <SectionHeading
            number="01"
            title="About Me"
            subtitle="A look into who I am, what drives me, and where I'm headed."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left column */}
          <ScrollReveal delay={0.1}>
            <div className="space-y-8">
              {/* Bio */}
              <div className="space-y-4">
                <h3 className="text-xl sm:text-2xl font-bold font-mono tracking-tight">
                  <GradientText
                    colors={["#2563eb", "#60efff", "#2563eb", "#60efff", "#2563eb"]}
                    animationSpeed={4}
                    showBorder={false}
                  >
                    {personalInfo.roleTitle}
                  </GradientText>
                </h3>
                {personalInfo.bio && (
                  <p className="text-body text-base sm:text-lg leading-relaxed text-secondary">
                    {personalInfo.bio}
                  </p>
                )}
                {personalInfo.shortBio && (
                  <p className="text-body text-base sm:text-lg leading-relaxed text-secondary">
                    {personalInfo.shortBio}
                  </p>
                )}
              </div>

              {/* Education */}
              <div className="card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-accent-subtle">
                    <GraduationCap size={20} className="text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {personalInfo.education.degree}
                    </h3>
                    <p className="text-sm text-muted">
                      {personalInfo.education.university} &bull;{" "}
                      {personalInfo.education.year}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-secondary">
                  Focus: {personalInfo.education.focus}
                </p>
              </div>

              {/* Current Interests */}
              <div>
                <h3 className="heading-3 text-foreground mb-4 flex items-center gap-2">
                  <Target size={18} className="text-accent" />
                  Current Interests
                </h3>
                <div className="flex flex-wrap gap-2">
                  {personalInfo.interests.map((interest) => (
                    <span key={interest} className="tag">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right column */}
          <ScrollReveal delay={0.2}>
            <div className="space-y-8">
              {/* Philosophy */}
              <div className="card p-6 border-l-[3px] border-l-accent">
                <blockquote className="text-body text-lg italic leading-relaxed">
                  &ldquo;{personalInfo.philosophy}&rdquo;
                </blockquote>
              </div>

              {/* Focus areas */}
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-lg bg-accent-subtle mt-1">
                    <Shield size={20} className="text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">
                      Cybersecurity Focus
                    </h3>
                    <p className="text-sm text-secondary leading-relaxed">
                      Passionate about understanding and defending against security
                      threats. Studying OWASP Top 10, penetration testing, and
                      secure software development to build applications that
                      protect users.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-lg bg-accent-subtle mt-1">
                    <Code size={20} className="text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">
                      Development Focus
                    </h3>
                    <p className="text-sm text-secondary leading-relaxed">
                      Building modern, performant web applications with React,
                      Next.js, and TypeScript. Every project is an opportunity to
                      write cleaner code and create better user experiences.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-lg bg-accent-subtle mt-1">
                    <BookOpen size={20} className="text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">
                      Currently Learning
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {personalInfo.currentLearning.map((item) => (
                        <span key={item} className="tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
