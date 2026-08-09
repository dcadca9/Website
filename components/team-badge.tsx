export function TeamBadge({ abbreviation, compact = false }: { abbreviation: string; compact?: boolean }) {
  return <span className={`team-badge ${compact ? "team-badge-compact" : ""}`} aria-hidden="true">{abbreviation.slice(0, 3).toUpperCase()}</span>;
}
