export function LeagueMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`league-mark ${compact ? "league-mark-compact" : ""}`} aria-hidden="true">
      <span className="mark-ball" />
      <span className="mark-copy">RB</span>
    </span>
  );
}
