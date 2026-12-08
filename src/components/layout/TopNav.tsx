import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

import { useLanyard } from "../../context/LanyardContext";
import GitHubIcon from "../icons/GitHubIcon";
import { navItems } from "./nav";

export default function TopNav() {
  const { presence } = useLanyard();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const user = presence?.discord_user;
  const status = presence?.discord_status ?? "offline";
  const avatarUrl = user?.avatar
    ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=64`
    : "/favicon.svg";

  return (
    <header className="topnav">
      <div className="topnav__inner">
        <Link to="/" className="topnav__brand" aria-label="vorlie.pl home">
          <span className="topnav__avatar-wrap">
            <img src={avatarUrl} alt="" className="topnav__avatar" />
            <span
              className={`topnav__status topnav__status--${status}`}
              title={`Discord: ${status}`}
            />
          </span>

          <span className="topnav__name">
            vorlie<span className="topnav__tld">.pl</span>
          </span>
        </Link>

        <nav className="topnav__links" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === "/"}
              className={({ isActive }) =>
                `topnav__link ${isActive ? "topnav__link--active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="topnav__actions">
          <a
            href="https://github.com/vorlie"
            target="_blank"
            rel="noopener noreferrer"
            className="topnav__icon-btn"
            aria-label="GitHub profile"
            title="GitHub"
          >
            <GitHubIcon size={15} />
          </a>

          <button
            type="button"
            className="topnav__icon-btn topnav__menu-btn"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          className="topnav__drawer"
          aria-label="Mobile navigation"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === "/"}
              className={({ isActive }) =>
                `topnav__drawer-link ${isActive ? "topnav__drawer-link--active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
