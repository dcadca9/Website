import Link from "next/link";

type EmptyStateProps = {
  label: string;
  title: string;
  description: string;
  href?: string;
  action?: string;
  compact?: boolean;
};

export function EmptyState({
  label,
  title,
  description,
  href,
  action,
  compact = false,
}: EmptyStateProps) {
  return (
    <div className={`empty-state ${compact ? "empty-state-compact" : ""}`}>
      <span className="empty-kicker">{label}</span>
      <div className="empty-court" aria-hidden="true"><span /></div>
      <h3>{title}</h3>
      <p>{description}</p>
      {href && action ? <Link className="text-action" href={href}>{action} <span>→</span></Link> : null}
    </div>
  );
}
