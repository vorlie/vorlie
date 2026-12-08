import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Play } from "lucide-react";

import GitHubIcon from "../components/icons/GitHubIcon";
import ProjectGrid from "../components/pages/projects/ProjectGrid";
import { useGitHubRepos } from "../hooks/useGitHubRepos";

export default function Projects() {
  const { repositories, loading, error } = useGitHubRepos();
  const [language, setLanguage] = useState("all");

  const languageCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const repo of repositories) {
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
      }
    }
    return [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [repositories]);

  const filteredProjects = useMemo(() => {
    if (language === "all") return repositories;
    return repositories.filter((repo) => repo.language === language);
  }, [repositories, language]);

  return (
    <div className="page projects-page">
      <header className="page-bar">
        <div className="page-bar__main">
          <span className="page-bar__eyebrow">Work / GitHub</span>
          <h1 className="page-bar__title">Projects</h1>
          <p className="page-bar__description">
            Things I've built, experimented with, and occasionally wondered why I started.
          </p>
        </div>

        <div className="page-bar__actions">
          <a
            href="https://github.com/vorlie"
            target="_blank"
            rel="noopener noreferrer"
            className="button button--secondary"
          >
            <GitHubIcon size={14} />
            GitHub
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </header>

      <section className="bento projects-spotlight" aria-label="Featured showcases">
        <Link
          to="/projects/iotaplayer"
          className="bento-cell bento-cell--interactive projects-spotlight__item"
        >
          <img
            src="/images/projects/iotaplayer.svg"
            alt=""
            className="projects-spotlight__icon"
          />
          <div className="projects-spotlight__text">
            <span className="cell-label cell-label--accent">Desktop App</span>
            <strong>IotaPlayer</strong>
            <span>Local-first music player with word-synced lyrics, MPV &amp; Web Audio EQ</span>
          </div>
          <ArrowUpRight size={16} className="projects-spotlight__arrow" aria-hidden="true" />
        </Link>

        <Link
          to="/motion"
          className="bento-cell bento-cell--interactive projects-spotlight__item"
        >
          <span className="projects-spotlight__play" aria-hidden="true">
            <Play size={16} fill="currentColor" />
          </span>
          <div className="projects-spotlight__text">
            <span className="cell-label">Portfolio</span>
            <strong>Motion design</strong>
            <span>Music visualizers and After Effects motion work</span>
          </div>
          <ArrowUpRight size={16} className="projects-spotlight__arrow" aria-hidden="true" />
        </Link>
      </section>

      {!loading && !error && languageCounts.length > 0 && (
        <div className="filter-chips" role="group" aria-label="Filter by language">
          <button
            type="button"
            className={`filter-chip ${language === "all" ? "filter-chip--active" : ""}`}
            onClick={() => setLanguage("all")}
          >
            All <span className="tabular">({repositories.length})</span>
          </button>

          {languageCounts.map(([item, count]) => (
            <button
              type="button"
              key={item}
              className={`filter-chip ${language === item ? "filter-chip--active" : ""}`}
              onClick={() => setLanguage(item)}
            >
              {item} <span className="tabular">({count})</span>
            </button>
          ))}
        </div>
      )}

      {loading && (
        <div className="projects-status">
          <span className="projects-status__dot" />
          Loading repositories from GitHub...
        </div>
      )}

      {error && (
        <div className="projects-status projects-status--error">
          <strong>Couldn't load projects.</strong>
          <span>{error}</span>
        </div>
      )}

      {!loading && !error && <ProjectGrid projects={filteredProjects} />}
    </div>
  );
}
