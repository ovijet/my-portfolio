"use client";

import type { ProjectItem } from "@/config/portfolio";
import { ProjectPreview } from "./ProjectPreview";

interface ProjectCardProps {
  project: ProjectItem;
  onJumpToBlog?: () => void;
}

export function ProjectCard({ project, onJumpToBlog }: ProjectCardProps) {
  return (
    <li className="shot">
      <div className="browser">
        <div className="browser-bar">
          <span className="lights" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="browser-url">{project.urlLabel}</span>
        </div>

        <div className="browser-view">
          <ProjectPreview
            variant={project.previewVariant}
            badge={project.metricBadge}
          />
        </div>
      </div>

      <div>
        <p className="shot-title">
          {project.href ? (
            <a
              href={project.href}
              onClick={(e) => {
                if (project.href === "#blog" && onJumpToBlog) {
                  e.preventDefault();
                  onJumpToBlog();
                }
              }}
            >
              {project.title}
            </a>
          ) : (
            project.title
          )}
        </p>

        <p className="shot-desc">{project.description}</p>

        <ul className="tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}

