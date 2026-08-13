"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import type { Project } from "@/data/projects";

import {
  ArrowLeft,
  ExternalLink,
  Shield,
  AlertTriangle,
  Lightbulb,
  Layers,
  Target,
  CheckCircle2,
  BookOpen,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";

interface ProjectCaseStudyProps {
  project: Project;
}

export function ProjectCaseStudy({ project }: ProjectCaseStudyProps) {
  const sections = [
    {
      title: "Overview",
      content: project.caseStudy.overview,
      icon: BookOpen,
    },
    {
      title: "Problem",
      content: project.caseStudy.problem,
      icon: Target,
    },
    {
      title: "Solution",
      content: project.caseStudy.solution,
      icon: Lightbulb,
    },
    {
      title: "Architecture",
      content: project.caseStudy.architecture,
      icon: Layers,
    },
    {
      title: "Security Considerations",
      content: project.caseStudy.securityConsiderations,
      icon: Shield,
    },
    {
      title: "Challenges",
      content: project.caseStudy.challenges,
      icon: AlertTriangle,
    },
    {
      title: "Results",
      content: project.caseStudy.results,
      icon: CheckCircle2,
    },
    {
      title: "Lessons Learned",
      content: project.caseStudy.lessonsLearned,
      icon: BookOpen,
    },
  ];

  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="container max-w-4xl">
        {/* Back link */}
        <ScrollReveal>
          <a href="/#projects" className="btn-secondary mb-8">
            <ArrowLeft size={16} />
            Back to Projects
          </a>
        </ScrollReveal>

        {/* Header */}
        <ScrollReveal delay={0.1}>
          <div className="mb-12">
            <p className="text-xs font-mono font-semibold text-accent uppercase tracking-widest mb-4">
              CASE STUDY
            </p>
            <h1 className="heading-1 text-foreground mb-4">{project.title}</h1>
            <p className="text-body text-lg max-w-2xl">
              {project.longDescription}
            </p>

            {/* Tech badges */}
            <div className="flex flex-wrap gap-2 mt-6">
              {project.technologies.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>

            {/* Action links */}
            <div className="flex items-center gap-4 mt-6">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <GithubIcon size={16} />
                  View Code
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <ExternalLink size={16} />
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* Case study sections */}
        <div className="space-y-8">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <ScrollReveal key={section.title} delay={index * 0.05}>
                <div className="card p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-accent-subtle">
                      <Icon size={16} className="text-accent" />
                    </div>
                    <h2 className="heading-3 text-foreground">
                      {section.title}
                    </h2>
                  </div>
                  <p className="text-body leading-relaxed">
                    {section.content}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Bottom navigation */}
        <ScrollReveal delay={0.1}>
          <div className="mt-16 pt-8 border-t border-border text-center">
            <Link href="/#projects" className="btn-secondary">
              <ArrowLeft size={16} />
              Back to All Projects
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </main>
  );
}
