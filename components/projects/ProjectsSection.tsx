"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/animations/StaggerChildren";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects, projectCategories } from "@/data/projects";


export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section" aria-label="Projects">
      <div className="container">
        <ScrollReveal>
          <SectionHeading
            number="03"
            title="Projects"
          />
        </ScrollReveal>

        {/* Filter tabs */}
        <ScrollReveal delay={0.1}>
          <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Project category filter">
            {projectCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`text-sm font-semibold px-4 py-2 rounded-md transition-all duration-200 cursor-pointer ${
                  activeFilter === cat.id
                    ? "bg-accent text-white shadow-sm"
                    : "bg-transparent text-secondary border border-border-strong hover:border-accent hover:text-accent hover:bg-accent-subtle"
                }`}
                role="tab"
                aria-selected={activeFilter === cat.id}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Project grid */}
        <StaggerChildren
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          key={activeFilter}
        >
          {filteredProjects.map((project) => (
            <StaggerItem key={project.slug} className="h-full">
              <ProjectCard project={project} featured={project.featured} />
            </StaggerItem>
          ))}
        </StaggerChildren>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted font-mono text-sm">
              No projects in this category yet.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
