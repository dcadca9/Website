import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import { SectionHeading } from "@/components/section-heading";
import { TeamBadge } from "@/components/team-badge";
import { leagueConfig, leagueRepository } from "@/lib/league";

export default async function Home() {
  const [teams, players, games, playerStats, standings, rankings, articles] = await Promise.all([
    leagueRepository.getTeams(),
    leagueRepository.getPlayers(),
    leagueRepository.getGames(),
    leagueRepository.getPlayerStats(),
    leagueRepository.getStandings(),
    leagueRepository.getRankings(),
    leagueRepository.getArticles(),
  ]);
  const teamById = new Map(teams.map((team) => [team.id, team]));

  return (
    <main>
      <section className="home-hero">
        <div className="site-shell home-hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span /> RBAPB / SEASON 01</p>
            <h1>THE COURT<br />IS <em>OURS.</em></h1>
            <p className="hero-lede">The official home of RBAPB basketball. Follow every game, ranking, performance, and story in one place.</p>
            <div className="hero-actions">
              <Link className="primary-button" href="/schedule">View schedule <span>→</span></Link>
              <Link className="secondary-button" href="/stats">Explore stats</Link>
            </div>
          </div>
          <div className="hero-court" aria-label="RBAPB season status">
            <div className="court-grid" aria-hidden="true"><span className="court-circle" /><span className="court-key" /></div>
            <div className="hero-scorebug"><span>{leagueConfig.season}</span><strong>PRESEASON</strong></div>
            <div className="hero-monogram">RB</div>
            <div className="hero-status"><span><i /> LEAGUE READY</span><span>TIP-OFF TO BE ANNOUNCED</span></div>
          </div>
        </div>
      </section>

      <section className="league-metrics">
        <div className="site-shell metrics-grid">
          <div><span>Registered teams</span><strong>{String(teams.length).padStart(2, "0")}</strong></div>
          <div><span>League players</span><strong>{String(players.length).padStart(2, "0")}</strong></div>
          <div><span>Scheduled games</span><strong>{String(games.length).padStart(2, "0")}</strong></div>
          <div><span>Current season</span><strong>{leagueConfig.season}</strong></div>
        </div>
      </section>

      <div className="site-shell home-content">
        <section className="content-section">
          <SectionHeading eyebrow="League dashboard" title="Next on the court" href="/schedule" action="Full schedule" />
          {games.length ? (
            <div className="game-card-grid">
              {games.slice(0, 3).map((game) => {
                const home = teamById.get(game.homeTeamId);
                const away = teamById.get(game.awayTeamId);
                return (
                  <article className="game-card" key={game.id}>
                    <div className="game-meta"><span>{new Date(game.startsAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span><strong>{game.status}</strong></div>
                    <div className="game-team"><TeamBadge abbreviation={away?.abbreviation ?? "AWY"} compact /><span>{away ? `${away.city} ${away.name}` : "Away team"}</span><strong>{game.awayScore ?? "—"}</strong></div>
                    <div className="game-team"><TeamBadge abbreviation={home?.abbreviation ?? "HME"} compact /><span>{home ? `${home.city} ${home.name}` : "Home team"}</span><strong>{game.homeScore ?? "—"}</strong></div>
                    <div className="game-footer"><span>{game.venue ?? "Venue TBA"}</span><span>{game.status === "scheduled" ? new Date(game.startsAt).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) : game.status.toUpperCase()}</span></div>
                  </article>
                );
              })}
            </div>
          ) : <EmptyState label="Schedule pending" title="The opening slate is waiting." description="Upcoming games will appear here as soon as the league schedule is published." href="/schedule" action="Open schedule" />}
        </section>

        <section className="dashboard-grid content-section">
          <div className="panel dashboard-main">
            <SectionHeading eyebrow="Conference race" title="Standings" href="/standings" action="Full table" />
            {standings.length ? <div className="mini-list">{standings.slice(0, 5).map((standing, index) => <div key={standing.teamId}><span>{index + 1}</span><strong>{standing.teamName}</strong><span>{standing.wins}-{standing.losses}</span></div>)}</div> : <EmptyState compact label="No records" title="Everyone starts even." description="Team records and streaks will update after results are entered." />}
          </div>
          <aside className="panel dashboard-side">
            <SectionHeading eyebrow="Performance" title="Stat leaders" href="/stats" action="All stats" />
            <div className="leader-categories" aria-hidden="true"><span>PTS</span><span>REB</span><span>AST</span></div>
            {playerStats.length ? <div className="mini-list leader-list">{[...playerStats].sort((a, b) => b.points - a.points).slice(0, 5).map((stat, index) => <div key={stat.id}><span>{index + 1}</span><strong>{stat.playerName}</strong><span>{stat.points.toFixed(1)}</span></div>)}</div> : <EmptyState compact label="Awaiting box scores" title="Leaders coming soon." description="The first completed game will establish the leaderboard." />}
          </aside>
        </section>

        <section className="dashboard-grid content-section">
          <div className="panel dashboard-main">
            <SectionHeading eyebrow="League pulse" title="Power rankings" href="/rankings" action="View rankings" />
            {rankings.length ? <div className="mini-list">{rankings.slice(0, 5).map((ranking) => <div key={ranking.teamId}><span>{ranking.rank}</span><strong>{ranking.teamName}</strong><span>{ranking.previousRank ? `${ranking.previousRank > ranking.rank ? "↑" : ranking.previousRank < ranking.rank ? "↓" : "—"}` : "NEW"}</span></div>)}</div> : <EmptyState compact label="Preseason" title="The board is still blank." description="Official RBAPB rankings will be published when the league is ready." />}
          </div>
          <aside className="season-card">
            <span className="eyebrow">SEASON 01</span>
            <strong>2026</strong>
            <p>A new league. A clean slate. Every possession starts here.</p>
            <Link href="/teams">Meet the teams <span>→</span></Link>
          </aside>
        </section>

        <section className="content-section articles-preview">
          <SectionHeading eyebrow="From the league" title="Latest articles" href="/articles" action="All stories" />
          {articles.length ? <div className="article-card-grid">{articles.slice(0, 3).map((article) => <article className="article-card" key={article.id}><div className="article-card-media" style={article.imageUrl ? { backgroundImage: `url(${article.imageUrl})` } : undefined}><span>{article.category}</span></div><div><span>{new Date(article.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span><h3>{article.title}</h3><p>{article.excerpt}</p></div></article>)}</div> : (
            <div className="article-empty-grid">
              <div className="article-placeholder featured"><span>FEATURED STORY</span><strong>League news will lead from here.</strong></div>
              <EmptyState compact label="Editorial desk" title="No stories published yet." description="Announcements, recaps, interviews, and league updates will appear here." href="/articles" action="Open articles" />
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
