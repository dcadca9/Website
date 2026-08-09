"use client";

import { useMemo, useState } from "react";
import type { PlayerSeasonStat, TeamSeasonStat } from "@/lib/league";

type AnyStat = PlayerSeasonStat | TeamSeasonStat;
type StatColumn = {
  key: string;
  label: string;
  category: string[];
  primary?: boolean;
  format?: "number" | "percent" | "plusMinus";
};

const playerColumns: StatColumn[] = [
  { key: "playerName", label: "Player", category: ["overview", "scoring", "rebounding", "playmaking", "defense", "shooting"], primary: true },
  { key: "teamName", label: "Team", category: ["overview", "scoring", "rebounding", "playmaking", "defense", "shooting"] },
  { key: "gamesPlayed", label: "GP", category: ["overview", "scoring", "rebounding", "playmaking", "defense", "shooting"], format: "number" },
  { key: "minutes", label: "MIN", category: ["overview"], format: "number" },
  { key: "points", label: "PTS", category: ["overview", "scoring"], format: "number" },
  { key: "rebounds", label: "REB", category: ["overview", "rebounding"], format: "number" },
  { key: "assists", label: "AST", category: ["overview", "playmaking"], format: "number" },
  { key: "steals", label: "STL", category: ["overview", "defense"], format: "number" },
  { key: "blocks", label: "BLK", category: ["overview", "defense"], format: "number" },
  { key: "turnovers", label: "TO", category: ["playmaking"], format: "number" },
  { key: "fieldGoalPercentage", label: "FG%", category: ["overview", "scoring", "shooting"], format: "percent" },
  { key: "threePointPercentage", label: "3P%", category: ["overview", "scoring", "shooting"], format: "percent" },
  { key: "freeThrowPercentage", label: "FT%", category: ["scoring", "shooting"], format: "percent" },
  { key: "plusMinus", label: "+/-", category: ["overview"], format: "plusMinus" },
];

const teamColumns: StatColumn[] = [
  { key: "teamName", label: "Team", category: ["overview", "scoring", "rebounding", "playmaking", "defense", "shooting"], primary: true },
  { key: "gamesPlayed", label: "GP", category: ["overview", "scoring", "rebounding", "playmaking", "defense", "shooting"], format: "number" },
  { key: "wins", label: "W", category: ["overview"], format: "number" },
  { key: "losses", label: "L", category: ["overview"], format: "number" },
  { key: "points", label: "PTS", category: ["overview", "scoring"], format: "number" },
  { key: "rebounds", label: "REB", category: ["overview", "rebounding"], format: "number" },
  { key: "assists", label: "AST", category: ["overview", "playmaking"], format: "number" },
  { key: "steals", label: "STL", category: ["overview", "defense"], format: "number" },
  { key: "blocks", label: "BLK", category: ["overview", "defense"], format: "number" },
  { key: "turnovers", label: "TO", category: ["playmaking"], format: "number" },
  { key: "fieldGoalPercentage", label: "FG%", category: ["overview", "scoring", "shooting"], format: "percent" },
  { key: "threePointPercentage", label: "3P%", category: ["overview", "scoring", "shooting"], format: "percent" },
  { key: "freeThrowPercentage", label: "FT%", category: ["scoring", "shooting"], format: "percent" },
  { key: "plusMinus", label: "+/-", category: ["overview"], format: "plusMinus" },
];

const categories = ["Overview", "Scoring", "Rebounding", "Playmaking", "Defense", "Shooting"];

function getValue(row: AnyStat, key: string) {
  return (row as unknown as Record<string, string | number>)[key];
}

function formatValue(value: string | number, format?: StatColumn["format"]) {
  if (typeof value === "string") return value;
  if (format === "percent") return `${value.toFixed(1)}%`;
  if (format === "plusMinus") return value > 0 ? `+${value.toFixed(1)}` : value.toFixed(1);
  return Number.isInteger(value) ? value : value.toFixed(1);
}

export function StatsExplorer({ players, teams }: { players: PlayerSeasonStat[]; teams: TeamSeasonStat[] }) {
  const [mode, setMode] = useState<"players" | "teams">("players");
  const [category, setCategory] = useState("overview");
  const [period, setPeriod] = useState("regular");
  const [view, setView] = useState("averages");
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState("points");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  const rows: AnyStat[] = mode === "players" ? players : teams;
  const columns = (mode === "players" ? playerColumns : teamColumns).filter((column) => column.category.includes(category));
  const filteredRows = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = normalized
      ? rows.filter((row) => JSON.stringify(row).toLowerCase().includes(normalized))
      : rows;
    return [...filtered].sort((a, b) => {
      const aValue = getValue(a, sortKey) ?? 0;
      const bValue = getValue(b, sortKey) ?? 0;
      const result = typeof aValue === "number" && typeof bValue === "number"
        ? aValue - bValue
        : String(aValue).localeCompare(String(bValue));
      return sortDirection === "asc" ? result : -result;
    });
  }, [query, rows, sortDirection, sortKey]);

  function changeSort(key: string) {
    if (sortKey === key) setSortDirection((direction) => direction === "asc" ? "desc" : "asc");
    else {
      setSortKey(key);
      setSortDirection("desc");
    }
  }

  return (
    <div className="stats-explorer">
      <div className="filter-stack">
        <div className="filter-row filter-row-primary">
          <div className="segment-control" aria-label="Statistics subject">
            {(["players", "teams"] as const).map((item) => (
              <button key={item} className={mode === item ? "selected" : ""} aria-pressed={mode === item} onClick={() => setMode(item)}>
                {item[0].toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>
          <div className="segment-control" aria-label="Season phase">
            {["regular", "playoffs", "combined"].map((item) => (
              <button key={item} className={period === item ? "selected" : ""} aria-pressed={period === item} onClick={() => setPeriod(item)}>
                {item[0].toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>
          <div className="segment-control" aria-label="Statistics format">
            {["averages", "totals"].map((item) => (
              <button key={item} className={view === item ? "selected" : ""} aria-pressed={view === item} onClick={() => setView(item)}>
                {item[0].toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>
          <label className="filter-select"><span className="sr-only">Season</span><select defaultValue="2026"><option>2026 Season</option></select></label>
        </div>

        <div className="filter-row filter-row-secondary">
          <div className="category-tabs" aria-label="Statistics category">
            {categories.map((item) => {
              const value = item.toLowerCase();
              return <button key={item} className={category === value ? "selected" : ""} aria-pressed={category === value} onClick={() => setCategory(value)}>{item}</button>;
            })}
          </div>
          <label className="search-field">
            <span aria-hidden="true">⌕</span>
            <span className="sr-only">Search players or teams</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${mode}...`} />
          </label>
        </div>
      </div>

      <div className="table-shell">
        <div className="table-scroll">
          <table className="data-table stats-table">
            <caption className="sr-only">RBAPB {mode} {category} statistics</caption>
            <thead>
              <tr>
                <th className="rank-column" scope="col">#</th>
                {columns.map((column) => {
                  const activeSort = sortKey === column.key;
                  return (
                    <th key={column.key} className={`${column.primary ? "primary-column" : ""} ${activeSort ? "sorted-column" : ""}`} scope="col" aria-sort={activeSort ? (sortDirection === "asc" ? "ascending" : "descending") : "none"}>
                      <button onClick={() => changeSort(column.key)}>{column.label}<span aria-hidden="true">{activeSort ? (sortDirection === "asc" ? "↑" : "↓") : "↕"}</span></button>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {filteredRows.length ? filteredRows.map((row, index) => (
                <tr key={row.id}>
                  <td className="rank-column">{index + 1}</td>
                  {columns.map((column) => <td key={column.key} className={`${column.primary ? "primary-column" : ""} ${sortKey === column.key ? "sorted-column" : ""}`}>{formatValue(getValue(row, column.key), column.format)}</td>)}
                </tr>
              )) : (
                <tr className="empty-table-row">
                  <td colSpan={columns.length + 1}>
                    <div className="table-empty">
                      <span className="empty-kicker">NO RECORDED GAMES</span>
                      <strong>No {mode} statistics yet.</strong>
                      <p>Statistics will populate here after the first box scores are entered.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="table-footer">
          <span>{filteredRows.length} results</span>
          <div><button disabled>Previous</button><span>Page 1 of 1</span><button disabled>Next</button></div>
        </div>
      </div>
    </div>
  );
}
