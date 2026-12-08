import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, FileText } from "lucide-react";

import type { BlogPost } from "../types/blog";

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadPosts() {
      try {
        const response = await fetch("/blog/posts.json");
        if (!response.ok) {
          throw new Error(`Failed to load posts: ${response.status}`);
        }
        const data = (await response.json()) as BlogPost[];
        if (!cancelled) {
          setPosts(data);
        }
      } catch (error) {
        console.error("Failed to load blog posts:", error);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadPosts();

    return () => {
      cancelled = true;
    };
  }, []);

  const tags = useMemo(
    () => Array.from(new Set(posts.flatMap((post) => post.tags))).sort(),
    [posts],
  );

  const filteredPosts = selectedTag
    ? posts.filter((post) => post.tags.includes(selectedTag))
    : posts;

  return (
    <div className="page blog-page">
      <header className="page-bar">
        <div className="page-bar__main">
          <span className="page-bar__eyebrow">Writing</span>
          <h1 className="page-bar__title">Blog</h1>
          <p className="page-bar__description">
            Thoughts on development, Linux, technology, and whatever I happen to be tinkering with.
          </p>
        </div>
      </header>

      {tags.length > 0 && (
        <div className="filter-chips" role="group" aria-label="Filter posts by tag">
          <button
            type="button"
            className={`filter-chip ${selectedTag === null ? "filter-chip--active" : ""}`}
            onClick={() => setSelectedTag(null)}
          >
            All <span className="tabular">({posts.length})</span>
          </button>

          {tags.map((tag) => (
            <button
              type="button"
              key={tag}
              className={`filter-chip ${selectedTag === tag ? "filter-chip--active" : ""}`}
              onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
            >
              #{tag}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div className="blog-state">
          <span className="blog-state__spinner" />
          Loading posts...
        </div>
      ) : filteredPosts.length === 0 ? (
        <div className="blog-state">
          <FileText size={18} aria-hidden="true" />
          <p>No posts found.</p>
        </div>
      ) : (
        <div className="bento blog-list">
          {filteredPosts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="bento-cell bento-cell--interactive blog-row"
            >
              <div className="blog-row__meta tabular">
                <time dateTime={post.date}>{post.date}</time>
                <span>{post.readingTime} min read</span>
              </div>

              <div className="blog-row__main">
                <h2 className="blog-row__title">{post.title}</h2>
                <p className="blog-row__excerpt">{post.excerpt}</p>
                <div className="blog-row__tags">
                  {post.tags.map((tag) => (
                    <span key={tag} className="mono-tag">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <ArrowUpRight size={16} className="blog-row__arrow" aria-hidden="true" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
