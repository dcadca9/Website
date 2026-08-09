import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { StatsExplorer } from "@/components/stats-explorer";
import { leagueRepository } from "@/lib/league";

export const metadata: Metadata = { title: "Statistics" };

export default async function StatsPage() {
  const [players, teams] = await Promise.all([leagueRepository.getPlayerStats(), leagueRepository.getTeamStats()]);
  return (
    <main className="site-shell page-main stats-page">
      <PageHeading eyebrow="League database" title="Statistics" description="Explore player and team performance across every RBAPB competition." />
      <StatsExplorer players={players} teams={teams} />
    </main>
  );
}
