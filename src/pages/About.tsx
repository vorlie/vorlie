import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import { featuredProjects } from "../data/projects";

const interests = [
  "Desktop applications",
  "Web development",
  "Game tooling",
  "Media & music",
  "Anime",
  "UI & theming",
];

const toolkitGroups = [
  { title: "Languages", items: ["TypeScript", "JavaScript", "Rust", "Python", "SQL"] },
  { title: "Frontend", items: ["React", "Vite", "HTML", "CSS"] },
  { title: "Desktop", items: ["Electron", "Tauri"] },
  { title: "Tooling & infra", items: ["Node.js", "SQLite", "GraphQL", "Git", "Linux"] },
];

export default function About() {
  return (
    <div className="page about-page">
      <header className="page-bar">
        <div className="page-bar__main">
          <span className="page-bar__eyebrow">00 / About</span>
          <h1 className="page-bar__title">
            Hey, I'm <span className="about-accent">Charlie</span> (Vorlie).
          </h1>
          <p className="page-bar__description">
            Self-taught developer from Poland who likes taking things apart, figuring out how they work, and building my own version of them.
          </p>
        </div>
      </header>

      <section className="bento about-bento-two" aria-label="Background">
        <div className="bento-cell">
          <div className="cell-bar">
            <span className="cell-label cell-label--accent">01 / What I do</span>
          </div>
          <p className="about-copy">
            I mostly work with TypeScript, React, Rust, Python, and Node.js, though I care more about making useful software than sticking to a particular stack.
          </p>
          <p className="about-copy">
            Most of my projects start with a simple <em>"I wonder if I could make this myself"</em> and turn into several weeks of tinkering.
          </p>
        </div>

        <div className="bento-cell">
          <div className="cell-bar">
            <span className="cell-label">02 / Outside of coding</span>
          </div>
          <p className="about-copy">
            I'm into games, music, anime, and messing around with technology — playing osu!, tweaking media servers, and tuning desktop setups.
          </p>
          <p className="about-copy">
            I also enjoy customizing interfaces, themes, and desktop environments where there's room to make things feel a little more mine.
          </p>
        </div>
      </section>

      <section className="bento about-bento-two" aria-label="Toolkit and interests">
        <div className="bento-cell">
          <div className="cell-bar">
            <span className="cell-label">03 / Toolkit</span>
          </div>

          <dl className="about-toolkit">
            {toolkitGroups.map((group) => (
              <div key={group.title} className="about-toolkit__row">
                <dt>{group.title}</dt>
                <dd>
                  {group.items.map((item) => (
                    <span key={item} className="mono-tag">
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="bento-cell">
          <div className="cell-bar">
            <span className="cell-label">04 / Things I like</span>
          </div>

          <div className="about-interests">
            {interests.map((interest) => (
              <span key={interest} className="about-interest">
                {interest}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bento about-projects-bento" aria-label="Currently building">
        <div className="bento-cell about-projects__head">
          <div className="cell-bar" style={{ marginBottom: 0 }}>
            <span className="cell-label">05 / Currently building</span>
            <Link to="/projects" className="cell-action">
              All projects
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {featuredProjects.map((project) => {
          const inner = (
            <>
              <div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </div>
              <ArrowUpRight size={15} className="about-project__arrow" aria-hidden="true" />
            </>
          );

          return project.internal ? (
            <Link
              key={project.id}
              to={project.href}
              className="bento-cell bento-cell--interactive about-project"
            >
              {inner}
            </Link>
          ) : (
            <a
              key={project.id}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bento-cell bento-cell--interactive about-project"
            >
              {inner}
            </a>
          );
        })}
      </section>
    </div>
  );
}
