import type { Metadata } from "next";
import { EmptyState } from "@/components/empty-state";
import { PageHeading } from "@/components/page-heading";
import { leagueRepository } from "@/lib/league";
import { TeamBadge } from "@/components/team-badge";

export const metadata: Metadata = { title: "Schedule" };

export default async function SchedulePage() {
  const [games, teams] = await Promise.all([leagueRepository.getGames(), leagueRepository.getTeams()]);
  const teamById = new Map(teams.map((team) => [team.id, team]));
  return (
    <main className="site-shell page-main">
      <PageHeading eyebrow="Season 01 / 2026" title="Schedule" description="Every matchup, result, and tip-off time across the RBAPB season." />
      <div className="page-controls">
        <div className="segment-control"><button className="selected" aria-pressed="true">Upcoming</button><button aria-pressed="false">Results</button></div>
        <div className="control-cluster"><label className="filter-select"><span className="sr-only">Season phase</span><select defaultValue="regular"><option value="regular">Regular season</option><option value="playoffs">Playoffs</option></select></label><label className="filter-select"><span className="sr-only">Season</span><select defaultValue="2026"><option>2026</option></select></label></div>
      </div>
      <section className="panel schedule-panel">
        <div className="panel-topline"><span>Date</span><span>Matchup</span><span>Time / Result</span></div>
        {games.length ? <div className="schedule-list">{games.map((game) => { const home = teamById.get(game.homeTeamId); const away = teamById.get(game.awayTeamId); return <article className="schedule-row" key={game.id}><time dateTime={game.startsAt}><strong>{new Date(game.startsAt).toLocaleDateString("en-US", { weekday: "short" })}</strong><span>{new Date(game.startsAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span></time><div className="schedule-matchup"><span><TeamBadge abbreviation={away?.abbreviation ?? "AWY"} compact />{away ? `${away.city} ${away.name}` : "Away team"}</span><i>at</i><span><TeamBadge abbreviation={home?.abbreviation ?? "HME"} compact />{home ? `${home.city} ${home.name}` : "Home team"}</span></div><div className="schedule-result"><strong>{game.status === "scheduled" ? new Date(game.startsAt).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) : `${game.awayScore ?? 0} — ${game.homeScore ?? 0}`}</strong><span>{game.status}</span></div></article>; })}</div> : <EmptyState label="Schedule pending" title="No games are scheduled yet." description="Once the season calendar is entered, matchups will be grouped here by date." />}
      </section>
    </main>
  );
}
