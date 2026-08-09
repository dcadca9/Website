"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LeagueMark } from "./league-mark";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/schedule", label: "Schedule" },
  { href: "/standings", label: "Standings" },
  { href: "/stats", label: "Stats" },
  { href: "/rankings", label: "Rankings" },
  { href: "/teams", label: "Teams" },
  { href: "/articles", label: "Articles" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="status-strip">
        <div className="site-shell status-inner">
          <span><i /> RBAPB LEAGUE OPERATIONS</span>
          <span>2026 PRESEASON</span>
        </div>
      </div>
      <div className="site-shell nav-row">
        <Link className="site-brand" href="/" onClick={() => setMenuOpen(false)}>
          <LeagueMark compact />
          <span className="brand-words"><strong>RBAPB</strong><small>Basketball League</small></span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link key={item.href} className={active ? "active" : ""} href={item.href} aria-current={active ? "page" : undefined}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="nav-actions">
          <span className="season-pill">Season 01</span>
          <Link className="primary-button header-button" href="/schedule">View schedule</Link>
          <button
            className={`menu-button ${menuOpen ? "open" : ""}`}
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span />
          </button>
        </div>
      </div>

      <nav className={`mobile-nav ${menuOpen ? "open" : ""}`} aria-label="Mobile navigation">
        {navigation.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <Link key={item.href} className={active ? "active" : ""} href={item.href} onClick={() => setMenuOpen(false)}>
              <span>{item.label}</span><span aria-hidden="true">↗</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
