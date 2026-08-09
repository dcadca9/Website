import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { leagueRepository } from "@/lib/league";

export const metadata: Metadata = { title: "Standings" };

export default async function StandingsPage() {
  const standings = await leagueRepository.getStandings();
  return (
    <main className="site-shell page-main">
      <PageHeading eyebrow="League table" title="Standings" description="Track every team through the regular season and playoff race." />
      <div className="page-controls"><div className="segment-control"><button className="selected" aria-pressed="true">Combined</button><button aria-pressed="false">Conference A</button><button aria-pressed="false">Conference B</button></div><label className="filter-select"><span className="sr-only">Season</span><select defaultValue="2026"><option>2026 Season</option></select></label></div>
      <section className="table-shell">
        <div className="table-scroll">
          <table className="data-table standings-table">
            <caption className="sr-only">RBAPB team standings</caption>
            <thead><tr><th scope="col">#</th><th className="primary-column" scope="col">Team</th><th scope="col">W</th><th scope="col">L</th><th scope="col">PCT</th><th scope="col">GB</th><th scope="col">Streak</th><th scope="col">Last 5</th></tr></thead>
            <tbody>{standings.length ? standings.map((standing, index) => <tr key={standing.teamId}><td>{index + 1}</td><td className="primary-column">{standing.teamName}</td><td>{standing.wins}</td><td>{standing.losses}</td><td>{standing.winPercentage.toFixed(3)}</td><td>{standing.gamesBehind.toFixed(1)}</td><td>{standing.streak}</td><td>—</td></tr>) : <tr className="empty-table-row"><td colSpan={8}><div className="table-empty"><span className="empty-kicker">SEASON NOT STARTED</span><strong>No team records yet.</strong><p>Standings will calculate automatically as final scores are recorded.</p></div></td></tr>}</tbody>
          </table>
        </div>
        <div className="table-footer"><span>0 teams</span><span>Updated after every final</span></div>
      </section>
    </main>
  );
}
