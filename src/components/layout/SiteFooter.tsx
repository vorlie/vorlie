import { Link } from "react-router-dom";
import { useLanyard } from "../../context/LanyardContext";

export default function SiteFooter() {
  const { presence } = useLanyard();
  const status = presence?.discord_status;

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__left">
          <span className="site-footer__brand">vorlie.pl</span>
          {status && (
            <span className="site-footer__status">
              <span className={`site-footer__dot site-footer__dot--${status}`} />
              {status}
            </span>
          )}
        </div>

        <nav className="site-footer__links" aria-label="Footer links">
          <a
            href="https://github.com/vorlie"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.last.fm/user/vorlie"
            target="_blank"
            rel="noopener noreferrer"
          >
            Last.fm
          </a>
          <Link to="/motion">Motion</Link>
          <Link to="/blog">Blog</Link>
        </nav>
      </div>
    </footer>
  );
}
