import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import { useLanyard } from "../../../context/LanyardContext";
import GitHubIcon from "../../icons/GitHubIcon";
import LanyardPresence from "../presence/LanyardPresence";

export default function Welcome() {
  const { presence, connected } = useLanyard();
  const status = presence?.discord_status ?? "offline";

  return (
    <section className="bento home-hero" aria-label="Introduction and live status">
      <div className="bento-cell home-hero__intro">
        <div className="cell-bar">
          <span className="cell-label cell-label--accent">
            Poland · Self-taught developer
          </span>
          <span className="home-hero__live">
            <span className={`home-hero__dot home-hero__dot--${status}`} />
            {presence ? status : connected ? "syncing" : "connecting"}
          </span>
        </div>

        <h1 className="home-hero__title">
          Vorlie<span>.</span>
          <small>// charlie</small>
        </h1>

        <p className="home-hero__bio">
          I build desktop tools, Rust CLIs, and web apps — mostly because I
          wanted to see how something works and ended up making my own version.
        </p>

        <div className="home-hero__actions">
          <Link to="/projects" className="button button--primary">
            Projects
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>

          <Link to="/about" className="button button--secondary">
            About me
          </Link>

          <a
            href="https://github.com/vorlie"
            target="_blank"
            rel="noopener noreferrer"
            className="button button--ghost"
          >
            <GitHubIcon size={14} />
            GitHub
          </a>
        </div>
      </div>

      <div className="bento-cell home-hero__signal">
        <div className="cell-bar">
          <span className="cell-label">Now / Discord</span>
          <Link to="/music" className="cell-action">
            Music
            <ArrowUpRight size={12} aria-hidden="true" />
          </Link>
        </div>

        {presence ? (
          <LanyardPresence presence={presence} />
        ) : (
          <div className="lanyard__empty">
            <span>
              {connected ? "Waiting for Discord..." : "Connecting to Discord..."}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
