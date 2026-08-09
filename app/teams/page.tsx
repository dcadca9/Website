import type { Metadata } from "next";
import { EmptyState } from "@/components/empty-state";
import { PageHeading } from "@/components/page-heading";
import { leagueRepository } from "@/lib/league";
import { TeamBadge } from "@/components/team-badge";

export const metadata: Metadata = { title: "Teams" };

export default async function TeamsPage() {
  const teams = await leagueRepository.getTeams();
  return (
    <main className="site-shell page-main">
      <PageHeading eyebrow="League directory" title="Teams" description="Team identities, rosters, records, and season performance." />
      <div className="page-controls"><label className="search-field wide-search"><span aria-hidden="true">⌕</span><span className="sr-only">Search teams</span><input placeholder="Search teams..." /></label><label className="filter-select"><span className="sr-only">Conference</span><select defaultValue="all"><option value="all">All conferences</option></select></label></div>
      <section className={teams.length ? "team-card-grid" : "panel teams-panel"}>{teams.length ? teams.map((team) => <article className="team-card" key={team.id}><TeamBadge abbreviation={team.abbreviation} /><div><span>{team.abbreviation}</span><h2>{team.city}<br />{team.name}</h2><p>Roster and team details will appear here.</p></div></article>) : <EmptyState label="Team directory" title="No teams have been added yet." description="Team cards, logos, rosters, and records will appear here once league registration is complete." />}</section>
    </main>
  );
}
