import { ReactNode, useEffect } from "react";
import { useLocation } from "react-router-dom";
import TopNav from "./TopNav";
import SiteFooter from "./SiteFooter";

interface AppShellProps {
  children: ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="site-shell">
      <div className="site-bg" aria-hidden="true" />
      <TopNav />
      <main className="site-main">{children}</main>
      <SiteFooter />
    </div>
  );
}
