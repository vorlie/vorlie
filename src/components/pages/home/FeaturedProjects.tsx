import { Link } from "react-router-dom";
import { ArrowUpRight, Play } from "lucide-react";

import { featuredProjects } from "../../../data/projects";
import { motionProjects, sortMotionProjects } from "../../../data/motion";

export default function FeaturedProjects() {
  const sortedMotion = sortMotionProjects(motionProjects);
  const featuredMotion =
    sortedMotion.find((project) => project.featured) ?? sortedMotion[0];

  return (
    <section className="bento home-work" aria-label="Selected work">
      <div className="bento-cell home-work__header">
        <div className="cell-bar" style={{ marginBottom: 0 }}>
          <span className="cell-label">01 / Selected Work</span>
          <Link to="/projects" className="cell-action">
            All projects
            <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {featuredProjects.map((project) => {
        const content = (
          <>
            <div className="home-work__card-top">
              <div className="home-work__title-row">
                <span
                  className="home-work__dot"
                  style={{ background: project.accent }}
                />
                <h3>{project.name}</h3>
                {project.badge && (
                  <span className="home-work__badge">{project.badge}</span>
                )}
              </div>

              <ArrowUpRight
                size={15}
                className="home-work__arrow"
                aria-hidden="true"
              />
            </div>

            <p className="home-work__desc">{project.description}</p>

            <div className="home-work__tags">
              {project.tags.map((tag) => (
                <span key={tag} className="mono-tag">
                  {tag}
                </span>
              ))}
            </div>
          </>
        );

        return project.internal ? (
          <Link
            key={project.id}
            to={project.href}
            className="bento-cell bento-cell--interactive home-work__card"
          >
            {content}
          </Link>
        ) : (
          <a
            key={project.id}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="bento-cell bento-cell--interactive home-work__card"
          >
            {content}
          </a>
        );
      })}

      {featuredMotion && (
        <div className="bento-cell home-work__motion">
          <Link
            to={`/motion/${featuredMotion.slug}`}
            className="home-work__motion-link"
          >
            <div className="home-work__motion-thumb">
              {featuredMotion.poster ? (
                <img
                  src={featuredMotion.poster}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <Play size={16} fill="currentColor" aria-hidden="true" />
              )}
            </div>

            <div className="home-work__motion-info">
              <span className="cell-label cell-label--accent">
                Motion · {featuredMotion.category}
              </span>
              <strong>{featuredMotion.title}</strong>
              <span>
                Music by {featuredMotion.artist.name}
                {featuredMotion.specs?.resolution
                  ? ` · ${featuredMotion.specs.resolution}`
                  : ""}
                {featuredMotion.specs?.frameRate
                  ? ` @ ${featuredMotion.specs.frameRate}`
                  : ""}
              </span>
            </div>

            <span className="home-work__motion-cta">
              Watch
              <ArrowUpRight size={14} aria-hidden="true" />
            </span>
          </Link>

          <Link to="/motion" className="home-work__motion-all">
            All motion
            <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </div>
      )}
    </section>
  );
}
