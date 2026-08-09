# RBAPB league website

A responsive Next.js website for the RBAPB basketball league. The public site
includes a league dashboard, schedule, standings, statistics explorer, power
rankings, team directory, and article hub.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Adding league data

Phase one uses an in-code repository in [`lib/league.ts`](lib/league.ts). The
typed arrays at the bottom of that file are intentionally empty. Add teams,
players, games, statistics, standings, rankings, and articles there when the
league is ready.

Player box scores should eventually be entered as raw values—made and attempted
shots, rebounds, assists, and so on—then totals, averages, and percentages
should be calculated from those records. This avoids conflicting statistics.

## Future admin dashboard

All pages read through the `LeagueRepository` interface. A database-backed
repository can replace the in-code implementation later without rebuilding the
public pages. A production admin area should include authentication, role-based
permissions, server-side validation, an audit log, and preferably box-score and
CSV entry workflows.

## Deployment

The project uses standard Next.js and is ready for the connected GitHub and
Vercel workflow. Push a commit to the configured repository to trigger a Vercel
deployment.
