const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Mesotherapy", href: "#mesotherapy" },
  { label: "Visit", href: "#info" },
  { label: "Reviews", href: "#reviews" },
];

const SiteHeader = () => (
  <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-sm border-b border-border">
    <div className="container flex items-center justify-between h-16">
      <a href="#" className="font-heading text-lg font-semibold text-foreground">
        Dr. Aditi's Clinic
      </a>
      <nav className="hidden md:flex items-center gap-8">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {l.label}
          </a>
        ))}
      </nav>
    </div>
  </header>
);

export default SiteHeader;
