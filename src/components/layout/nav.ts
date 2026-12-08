export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Motion", href: "/motion" },
  { label: "Blog", href: "/blog" },
  { label: "Music", href: "/music" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
];
