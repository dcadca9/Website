export const leagueConfig = {
  name: "RBAPB",
  sport: "Basketball",
  season: "2026",
  timezone: "America/New_York",
  tagline: "The court is ours.",
} as const;

export type Team = {
  id: string;
  slug: string;
  city: string;
  name: string;
  abbreviation: string;
  logoUrl?: string;
  primaryColor?: string;
};

export type Player = {
  id: string;
  slug: string;
  displayName: string;
  handle?: string;
  avatarUrl?: string;
};

export type RosterMembership = {
  id: string;
  playerId: string;
  teamId: string;
  startsOn: string;
  endsOn?: string;
  jerseyNumber?: number;
};

export type Game = {
  id: string;
  startsAt: string;
  venue?: string;
  homeTeamId: string;
  awayTeamId: string;
  homeScore?: number;
  awayScore?: number;
  status: "scheduled" | "live" | "final" | "postponed";
};

export type PlayerGameStat = {
  id: string;
  gameId: string;
  playerId: string;
  teamId: string;
  minutes: number;
  points: number;
  fieldGoalsMade: number;
  fieldGoalsAttempted: number;
  threePointersMade: number;
  threePointersAttempted: number;
  freeThrowsMade: number;
  freeThrowsAttempted: number;
  offensiveRebounds: number;
  defensiveRebounds: number;
  assists: number;
  steals: number;
  blocks: number;
  turnovers: number;
  personalFouls: number;
  plusMinus: number;
};

export type PlayerSeasonStat = {
  id: string;
  playerName: string;
  teamName: string;
  gamesPlayed: number;
  minutes: number;
  points: number;
  rebounds: number;
  assists: number;
  steals: number;
  blocks: number;
  turnovers: number;
  fieldGoalPercentage: number;
  threePointPercentage: number;
  freeThrowPercentage: number;
  plusMinus: number;
};

export type TeamSeasonStat = {
  id: string;
  teamName: string;
  gamesPlayed: number;
  wins: number;
  losses: number;
  points: number;
  rebounds: number;
  assists: number;
  steals: number;
  blocks: number;
  turnovers: number;
  fieldGoalPercentage: number;
  threePointPercentage: number;
  freeThrowPercentage: number;
  plusMinus: number;
};

export type Standing = {
  teamId: string;
  teamName: string;
  wins: number;
  losses: number;
  winPercentage: number;
  gamesBehind: number;
  streak: string;
};

export type Ranking = {
  teamId: string;
  teamName: string;
  rank: number;
  previousRank?: number;
  note?: string;
};

export type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  imageUrl?: string;
};

export interface LeagueRepository {
  getTeams(): Promise<Team[]>;
  getPlayers(): Promise<Player[]>;
  getGames(): Promise<Game[]>;
  getPlayerStats(): Promise<PlayerSeasonStat[]>;
  getTeamStats(): Promise<TeamSeasonStat[]>;
  getStandings(): Promise<Standing[]>;
  getRankings(): Promise<Ranking[]>;
  getArticles(): Promise<Article[]>;
}

class InCodeLeagueRepository implements LeagueRepository {
  async getTeams() { return teams; }
  async getPlayers() { return players; }
  async getGames() { return games; }
  async getPlayerStats() { return playerStats; }
  async getTeamStats() { return teamStats; }
  async getStandings() { return standings; }
  async getRankings() { return rankings; }
  async getArticles() { return articles; }
}

// Phase one data source. Add real records here when the league is ready.
// A future admin dashboard can replace this repository without changing pages.
const teams: Team[] = [];
const players: Player[] = [];
const games: Game[] = [];
const playerStats: PlayerSeasonStat[] = [];
const teamStats: TeamSeasonStat[] = [];
const standings: Standing[] = [];
const rankings: Ranking[] = [];
const articles: Article[] = [];

export const leagueRepository: LeagueRepository = new InCodeLeagueRepository();
