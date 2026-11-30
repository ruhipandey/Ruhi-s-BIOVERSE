import { Link, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ArrowUpRight, Flower2, Menu, X, Sprout, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navigation } from "@/lib/portfolio";
export function Site({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <>
      <header className="site-header">
        <div className="site-container flex h-full items-center justify-between">
          <Link to="/" className="wordmark flex items-center gap-2" aria-label="Ruhi home">
            Ruhi
            <span className="text-primary">
              <Flower2 size={25} strokeWidth={1.3} />
            </span>
            <span className="ml-3 hidden border-l border-border pl-4 font-sans text-[9px] uppercase tracking-[2px] text-muted-foreground sm:block">
              A little world of discovery
            </span>
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
            {navigation.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={`nav-link ${pathname === n.to ? "active" : ""}`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        {open && (
          <nav className="mobile-nav lg:hidden" aria-label="Mobile navigation">
            {navigation.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={`nav-link ${pathname === n.to ? "active" : ""}`}
                onClick={() => setOpen(false)}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        )}
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="site-container">
          <div className="flex flex-wrap items-start justify-between gap-8">
            <div>
              <Link to="/" className="wordmark text-primary">
                Ruhi’s BioVerse <span className="text-xl">🌷</span>
              </Link>
              <p className="mt-2 text-xs text-muted-foreground">
                Growing through curiosity, learning through science. 🌱
              </p>
            </div>
            <nav className="flex flex-wrap gap-5" aria-label="Footer navigation">
              {navigation.map((n) => (
                <Link key={n.to} to={n.to} className="nav-link">
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-border pt-5 text-[10px] text-muted-foreground">
            <span>© {new Date().getFullYear()} Ruhi’s BioVerse. All rights reserved.</span>
            <span className="flex items-center gap-1">
              A little science. A little soul. A lot of curiosity. <Heart size={11} />
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <div className="eyebrow">
        <Sprout size={14} />
        {eyebrow}
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="page-intro">
      <div className="site-container">
        <div className="eyebrow">
          <Flower2 size={14} />
          {eyebrow}
        </div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </div>
  );
}
export function ConnectBand() {
  return (
    <section className="section section-tint">
      <div className="site-container flex flex-wrap items-center justify-between gap-6">
        <div>
          <div className="eyebrow">
            <Flower2 size={14} />
            Let’s grow together
          </div>
          <h2 className="mt-3 text-4xl">Every connection is a new beginning.</h2>
        </div>
        <Button asChild size="lg">
          <Link to="/contact">
            Let’s Connect <ArrowUpRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
