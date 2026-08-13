"use client";

import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/animations/StaggerChildren";
import { projects } from "@/data/projects";
import { ArrowRight, ExternalLink, Star } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";

export function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <section id="projects" className="section" aria-label="Featured Projects">
      <div className="container">
        <ScrollReveal>
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-bold text-foreground uppercase tracking-wide">
                Featured Projects
              </h2>
            </div>
            <a
              href="#projects-all"
              className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-accent transition-colors"
            >
              VIEW ALL PROJECTS
              <ArrowRight size={16} />
            </a>
          </div>
        </ScrollReveal>

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((project) => (
            <StaggerItem key={project.slug} className="h-full">
              <div className="card overflow-hidden group transition-all duration-300 hover:translate-y-[-4px] h-full flex flex-col">
                {/* Project Screenshot Area */}
                <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-stone-50 to-stone-100 border-b border-border flex-shrink-0">
                  {/* Mock browser chrome */}
                  <div className="absolute top-0 left-0 right-0 h-7 bg-stone-100 border-b border-border/50 flex items-center px-3 gap-1.5 z-10">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-300/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-300/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-300/60" />
                    <div className="flex-1 ml-2">
                      <div className="h-3.5 bg-white rounded-sm border border-border/30 max-w-[140px] flex items-center px-2">
                        <span className="text-[7px] text-muted font-mono truncate">
                          {project.liveUrl || `sdhevatamil.com/${project.slug}`}
                        </span>
                      </div>
                    </div>
                  </div>
                  {/* Content area */}
                  <div className="absolute inset-0 pt-7 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-14 h-14 mx-auto mb-2 rounded-xl bg-white shadow-sm border border-border flex items-center justify-center">
                        <span className="text-xl font-bold text-accent">
                          {project.title.charAt(0)}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-muted">
                        {project.slug}
                      </span>
                    </div>
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors duration-300" />
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-bold text-foreground text-sm line-clamp-1">
                        {project.title}
                      </h3>
                      <Star size={12} className="text-amber-400 fill-amber-400 flex-shrink-0" />
                    </div>
                    <p className="text-xs text-secondary leading-relaxed mb-4 line-clamp-2 min-h-[2.25rem]">
                      {project.description}
                    </p>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4 min-h-[1.5rem]">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span key={tech} className="tag text-[10px]">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-3 border-t border-border/50 mt-auto">
                    <div className="flex items-center gap-3">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-secondary hover:text-accent transition-colors"
                          aria-label={`${project.title} source code`}
                        >
                          <GithubIcon size={16} />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-secondary hover:text-accent transition-colors"
                          aria-label={`${project.title} live demo`}
                        >
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </div>
                    <a
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-foreground hover:text-accent transition-colors"
                    >
                      VIEW CASE STUDY
                      <ArrowRight size={12} />
                    </a>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>

        {/* Mobile "View All" link */}
        <div className="mt-8 text-center md:hidden">
          <a
            href="#projects-all"
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-accent transition-colors"
          >
            VIEW ALL PROJECTS
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
