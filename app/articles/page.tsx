import type { Metadata } from "next";
import { EmptyState } from "@/components/empty-state";
import { PageHeading } from "@/components/page-heading";
import { leagueRepository } from "@/lib/league";

export const metadata: Metadata = { title: "Articles" };

export default async function ArticlesPage() {
  const articles = await leagueRepository.getArticles();
  return (
    <main className="site-shell page-main">
      <PageHeading eyebrow="League newsroom" title="Articles" description="Announcements, game recaps, interviews, analysis, and stories from around RBAPB." />
      <div className="page-controls"><div className="category-tabs"><button className="selected" aria-pressed="true">All</button><button aria-pressed="false">News</button><button aria-pressed="false">Recaps</button><button aria-pressed="false">Features</button></div><label className="search-field wide-search"><span aria-hidden="true">⌕</span><span className="sr-only">Search articles</span><input placeholder="Search articles..." /></label></div>
      <section className="articles-page-grid">
        <div className="article-feature-blank"><span>RBAPB EDITORIAL</span><strong>Stories from every side of the league.</strong><p>The lead story will live here.</p></div>
        <div className="panel article-list-panel">{articles.length ? <div className="article-list">{articles.map((article) => <article key={article.id}><div><span>{article.category}</span><time dateTime={article.publishedAt}>{new Date(article.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</time></div><h2>{article.title}</h2><p>{article.excerpt}</p></article>)}</div> : <EmptyState compact label="Newsroom ready" title="No articles published yet." description="The first announcement, recap, or feature will appear here when it is ready." />}</div>
      </section>
    </main>
  );
}
