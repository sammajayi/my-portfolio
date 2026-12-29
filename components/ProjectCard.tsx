"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { GithubIcon, Globe02Icon, ArrowDown01Icon, ArrowUp01Icon } from "hugeicons-react";
import { motion } from "framer-motion";
import type { Project, ProjectLink } from "@/app/data/project";

const linkIcons: Record<ProjectLink["type"], React.ReactNode> = {
  github: <GithubIcon size={18} aria-hidden="true" />,
  live: <Globe02Icon size={18} aria-hidden="true" />,
};

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const panelId = React.useId();

  return (
    <div className={cn("flex flex-col group py-1", className)}>
      <div className="flex flex-row items-center justify-between">
        <h3 className="text-base font-semibold text-foreground">{project.name}</h3>
        <div className="-mr-3.5 flex items-center">
          {project.links.map((link) => (
            <Link
              key={link.type}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} ${link.type === "github" ? "source code" : "live site"} (opens in a new tab)`}
              className="text-muted hover:text-foreground transition-colors duration-200 inline-flex size-11 items-center justify-center rounded focus-visible:outline-2 focus-visible:outline-bright-marine"
            >
              {linkIcons[link.type]}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            aria-expanded={isExpanded}
            aria-controls={panelId}
            aria-label={`${isExpanded ? "Hide" : "Show"} details for ${project.name}`}
            className="text-muted hover:text-foreground transition-colors duration-200 inline-flex size-11 items-center justify-center rounded focus-visible:outline-2 focus-visible:outline-bright-marine"
          >
            {isExpanded ? <ArrowUp01Icon size={18} aria-hidden="true" /> : <ArrowDown01Icon size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{
          opacity: isExpanded ? 1 : 0,
          height: isExpanded ? "auto" : 0,
        }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        id={panelId}
        inert={!isExpanded}
        className="overflow-hidden"
      >
        <p className="text-sm text-muted pb-3 pt-1">{project.description}</p>
      </motion.div>
    </div>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  if (!project.featured) return null;
  const primary = project.links.find((link) => link.type === "live") ?? project.links[0];

  return (
    <div className="mb-4 overflow-hidden rounded-lg border border-alabaster-grey bg-surface transition-colors hover:border-bright-marine/40">
      <a href={primary.href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
        <Image
          src={project.featured.image}
          alt={project.featured.imageAlt}
          width={1200}
          height={630}
          sizes="(min-width: 672px) 608px, 100vw"
          className="h-auto w-full"
        />
      </a>
      <div className="p-5">
        <h3 className="font-display text-xl font-bold text-foreground">{project.name}</h3>
        <p className="mt-2 text-sm leading-6 text-muted">{project.description}</p>
        <div className="mt-2 flex flex-wrap gap-x-5">
          {project.links.map((link) => (
            <a
              key={link.type}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} ${link.type === "github" ? "source code" : "live site"} (opens in a new tab)`}
              className="inline-flex min-h-11 items-center gap-1.5 rounded text-sm font-medium text-foreground transition-colors hover:text-bright-marine"
            >
              {linkIcons[link.type]}
              {link.type === "github" ? "Source code" : "Live site"}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

interface ProjectListProps {
  projects: Project[];
}

export function ProjectList({ projects }: ProjectListProps) {
  const [expanded, setExpanded] = React.useState(false);
  const featured = projects.filter((project) => project.featured);
  const rest = projects.filter((project) => !project.featured);
  const displayed = expanded ? rest : rest.slice(0, 5);
  const showLoadMore = !expanded && rest.length > 5;

  return (
    <div className="flex flex-col">
      {featured.map((project) => (
        <FeaturedProject key={project.name} project={project} />
      ))}
      {displayed.map((project, index) => (
        <ProjectCard
          key={project.name}
          project={project}
          className={index !== 0 ? "border-t border-alabaster-grey" : ""}
        />
      ))}

      <div className="flex">
        {showLoadMore && (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="min-h-11 text-sm text-muted hover:text-foreground transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bright-marine"
          >
            Load More <ArrowDown01Icon size={18} className="inline" aria-hidden="true" />
          </button>
        )}
        {expanded && rest.length > 5 && (
          <button
            type="button"
            onClick={() => setExpanded(false)}
            className="min-h-11 text-sm text-muted hover:text-foreground transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bright-marine"
          >
            Show Less <ArrowUp01Icon size={18} className="inline" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
