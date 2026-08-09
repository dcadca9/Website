import Link from "next/link";
import { LeagueMark } from "./league-mark";

const footerLinks = [
  ["Schedule", "/schedule"],
  ["Standings", "/standings"],
  ["Statistics", "/stats"],
  ["Rankings", "/rankings"],
  ["Articles", "/articles"],
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-shell footer-top">
        <div>
          <Link className="site-brand footer-brand" href="/">
            <LeagueMark />
            <span className="brand-words"><strong>RBAPB</strong><small>Basketball League</small></span>
          </Link>
          <p>A modern home for league schedules, standings, player statistics, rankings, and stories.</p>
        </div>
        <nav aria-label="Footer navigation">
          {footerLinks.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
      </div>
      <div className="site-shell footer-bottom">
        <span>© {new Date().getFullYear()} RBAPB</span>
        <span>THE COURT IS OURS.</span>
      </div>
    </footer>
  );
}
