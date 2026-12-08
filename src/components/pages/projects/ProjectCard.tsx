import { ExternalLink, GitFork, Star } from "lucide-react";

import GitHubIcon from "../../icons/GitHubIcon";
import { GitHubRepository } from "../../../types/github";

interface ProjectCardProps {
  project: GitHubRepository;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-card__top">
        <div className="project-card__title-wrap">
          <GitHubIcon size={14} className="project-card__icon" />
          <h2>
            <a
              href={project.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__name-link"
            >
              {project.name}
            </a>
          </h2>
        </div>

        <div className="project-card__links">
          <a
            href={project.html_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.name} on GitHub`}
            title="GitHub repository"
          >
            <GitHubIcon size={14} />
          </a>

          {project.homepage && (
            <a
              href={project.homepage}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.name} website`}
              title="Live site"
            >
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>

      <div className="project-card__body">
        <p>{project.description || "No description provided."}</p>

        {project.topics.length > 0 && (
          <div className="project-card__topics">
            {project.topics.slice(0, 4).map((topic) => (
              <span key={topic} className="mono-tag">
                {topic}
              </span>
            ))}
          </div>
        )}
      </div>

      <footer className="project-card__footer">
        <div className="project-card__language">
          {project.language && (
            <>
              <span className="project-card__language-dot" />
              {project.language}
            </>
          )}
        </div>

        <div className="project-card__stats tabular">
          {project.stargazers_count > 0 && (
            <span>
              <Star size={12} aria-hidden="true" />
              {project.stargazers_count}
            </span>
          )}

          {project.forks_count > 0 && (
            <span>
              <GitFork size={12} aria-hidden="true" />
              {project.forks_count}
            </span>
          )}
        </div>
      </footer>
    </article>
  );
}
