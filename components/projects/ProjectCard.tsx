"use client";

import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import type { Project } from "@/data/projects";


interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <div
      className={`card group overflow-hidden transition-all duration-300 hover:translate-y-[-4px] h-full flex flex-col ${
        featured ? "lg:col-span-1" : ""
      }`}
    >
      {/* Image area */}
      <div className="relative aspect-video overflow-hidden bg-secondary/10 flex-shrink-0">
        <Image
          src={project.imageUrl}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          unoptimized
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors duration-300" />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 justify-between">
        <div>
          {/* Title row */}
          <div className="flex items-start justify-between mb-2 gap-2">
            <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors duration-200 line-clamp-1">
              {project.title}
            </h3>
            <ArrowUpRight
              size={16}
              className="text-muted group-hover:text-accent group-hover:translate-x-[2px] group-hover:-translate-y-[2px] transition-all duration-200 flex-shrink-0 mt-1"
            />
          </div>

          {/* Description */}
          <p className="text-sm text-secondary leading-relaxed mb-4 line-clamp-2 min-h-[2.5rem]">
            {project.description}
          </p>

          {/* Technology badges */}
          <div className="flex flex-wrap gap-1.5 mb-4 min-h-[1.75rem]">
            {project.technologies.slice(0, 4).map((tech) => (
              <span key={tech} className="tag text-[10px]">
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="tag text-[10px] opacity-60">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>
        </div>

        {/* Action links */}
        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-border/50 mt-auto">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-xs py-1.5 px-3"
            >
              <GithubIcon size={13} />
              Code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-xs py-1.5 px-3"
            >
              <ExternalLink size={13} />
              Live Demo
            </a>
          )}
          <a
            href={`#project-${project.slug}`}
            className="btn-primary text-xs py-1.5 px-3 ml-auto"
          >
            Case Study →
          </a>
        </div>
      </div>
    </div>
  );
}
