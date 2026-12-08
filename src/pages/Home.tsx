import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import Welcome from "../components/pages/home/Welcome";
import FeaturedProjects from "../components/pages/home/FeaturedProjects";
import Buttons88x31 from "../components/pages/home/Buttons88x31";
import type { BlogPost } from "../types/blog";

const toolkitRows = [
  { label: "Languages", items: ["TypeScript", "Rust", "Python", "SQL"] },
  { label: "Frontend", items: ["React", "Vite", "CSS"] },
  { label: "Desktop", items: ["Electron", "Tauri"] },
  { label: "Tooling", items: ["Node.js", "SQLite", "Linux"] },
];

export default function Home() {
  const [posts, setPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    let cancelled = false;

    fetch("/blog/posts.json")
      .then((res) => (res.ok ? res.json() : []))
      .then((data: BlogPost[]) => {
        if (!cancelled && Array.isArray(data)) {
          setPosts(data.slice(0, 4));
        }
      })
      .catch(() => {
        if (!cancelled) setPosts([]);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="page home">
      <Welcome />

      <FeaturedProjects />

      <section className="bento home-bottom-bento" aria-label="Writing and toolkit">
        <div className="bento-cell home-writing">
          <div className="cell-bar">
            <span className="cell-label">02 / Writing</span>
            <Link to="/blog" className="cell-action">
              All posts
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>

          {posts.length > 0 ? (
            <div className="home-writing__list">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  className="home-writing__row"
                >
                  <time dateTime={post.date} className="home-writing__date tabular">
                    {post.date}
                  </time>
                  <span className="home-writing__title">{post.title}</span>
                  <span className="home-writing__meta tabular">
                    {post.readingTime}m
                  </span>
                  <ArrowUpRight
                    size={13}
                    className="home-writing__arrow"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          ) : (
            <p className="home-writing__empty">Loading recent posts...</p>
          )}
        </div>

        <div className="bento-cell home-toolkit">
          <div className="cell-bar">
            <span className="cell-label">03 / Toolkit</span>
            <Link to="/about" className="cell-action">
              About
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <dl className="home-toolkit__list">
            {toolkitRows.map((row) => (
              <div key={row.label} className="home-toolkit__row">
                <dt>{row.label}</dt>
                <dd>
                  {row.items.map((item) => (
                    <span key={item} className="mono-tag">
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Buttons88x31 />
    </div>
  );
}
