import type { Metadata } from "next";
import { EmptyState } from "@/components/empty-state";
import { PageHeading } from "@/components/page-heading";
import { leagueRepository } from "@/lib/league";

export const metadata: Metadata = { title: "Rankings" };

export default async function RankingsPage() {
  const rankings = await leagueRepository.getRankings();
  return (
    <main className="site-shell page-main">
      <PageHeading eyebrow="Weekly league pulse" title="Power rankings" description="A weekly view of the teams shaping the RBAPB title race." />
      <div className="page-controls"><div className="segment-control"><button className="selected" aria-pressed="true">Teams</button><button aria-pressed="false">Players</button></div><label className="filter-select"><span className="sr-only">Ranking week</span><select defaultValue="preseason"><option value="preseason">Preseason</option></select></label></div>
      <section className="rankings-layout">
        <div className="panel rankings-list">
          <div className="panel-topline"><span>Rank</span><span>Team</span><span>Movement</span></div>
          {rankings.length ? <div className="ranking-rows">{rankings.map((ranking) => <article key={ranking.teamId}><strong>{ranking.rank}</strong><div><h3>{ranking.teamName}</h3><p>{ranking.note ?? "No ranking note has been added."}</p></div><span>{ranking.previousRank ? `Prev. ${ranking.previousRank}` : "New"}</span></article>)}</div> : <EmptyState label="Preseason board" title="Rankings have not been released." description="The first official ranking will appear here with movement and weekly analysis." />}
        </div>
        <aside className="panel ranking-note"><span className="empty-kicker">HOW IT WORKS</span><h2>More than a win-loss record.</h2><p>RBAPB power rankings can combine recent form, schedule strength, results, and league analysis. The exact method can be finalized before the first release.</p></aside>
      </section>
    </main>
  );
}
