import { Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { articles } from "@/data/articles";
import { articleRankings } from "@/data/article-rankings";
import SEO from "@/components/SEO";
import Picture from "@/components/Picture";

const categoryColors: Record<string, string> = {
  "Market Trends": "bg-accent/10 text-accent",
  "Trade Policy": "bg-primary/10 text-primary",
  Technology: "bg-accent/10 text-accent",
  "Supply Chain": "bg-primary/10 text-primary",
  Compliance: "bg-accent/10 text-accent",
};

const sortByPublicationDate = (a: (typeof articles)[number], b: (typeof articles)[number]) => {
  const dateA = Date.parse(a.dateISO || a.date);
  const dateB = Date.parse(b.dateISO || b.date);
  const timestampA = Number.isFinite(dateA) ? dateA : 0;
  const timestampB = Number.isFinite(dateB) ? dateB : 0;
  return timestampB - timestampA;
};

const dateSortedArticles = [...articles].sort(sortByPublicationDate);
const uniqueDateSortedArticles = dateSortedArticles.filter(
  (article, index, list) =>
    list.findIndex((candidate) => candidate.slug === article.slug) === index,
);

const articleCounts = new Map<string, number>();
for (const article of articles) {
  articleCounts.set(article.slug, (articleCounts.get(article.slug) || 0) + 1);
}
const articleBySlug = new Map(articles.map((article) => [article.slug, article]));

const indiaDateParts = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).formatToParts(new Date());
const indiaDatePart = (type: string) =>
  indiaDateParts.find((part) => part.type === type)?.value || "";
const indiaToday =
  `${indiaDatePart("year")}-${indiaDatePart("month")}-${indiaDatePart("day")}`;

const shiftIsoDate = (value: string, days: number) => {
  const match = /^(\\d{4})-(\\d{2})-(\\d{2})$/.exec(value);
  if (!match) return "";
  const [, year, month, day] = match;
  return new Date(Date.UTC(Number(year), Number(month) - 1, Number(day) + days))
    .toISOString()
    .slice(0, 10);
};

const expectedWindowEnd = shiftIsoDate(indiaToday, -1);
const expectedWindowStart = shiftIsoDate(expectedWindowEnd, -27);
const reportingWindow = articleRankings.reportingWindow;
const refreshedAtMs = articleRankings.refreshedAt
  ? Date.parse(articleRankings.refreshedAt)
  : Number.NaN;
const rankingAgeMs = Date.now() - refreshedAtMs;
const isRecentRefresh =
  Number.isFinite(refreshedAtMs) &&
  rankingAgeMs >= -5 * 60 * 1000 &&
  rankingAgeMs <= 8 * 24 * 60 * 60 * 1000;

const rankingSlugs = articleRankings.articles.map((item) => item.slug);
const hasUniqueRankingSlugs = new Set(rankingSlugs).size === rankingSlugs.length;
const rankingEntriesAreValid = articleRankings.articles.every((item) => {
  const article = articleBySlug.get(item.slug);
  return (
    !!article &&
    articleCounts.get(item.slug) === 1 &&
    Number.isInteger(item.pageViews) &&
    item.pageViews >= 0 &&
    item.publicationDate === (article.dateISO || article.date)
  );
});

const rankedEntries = [...articleRankings.articles]
  .map((item) => ({
    item,
    article: articleBySlug.get(item.slug)!,
  }))
  .sort(
    (a, b) =>
      b.item.pageViews - a.item.pageViews ||
      sortByPublicationDate(a.article, b.article) ||
      a.article.slug.localeCompare(b.article.slug),
  );

const hasCurrentRanking =
  articleRankings.status === "ready" &&
  articleRankings.metric === "screenPageViews" &&
  articleRankings.channelScope === "all" &&
  reportingWindow?.periodDays === 28 &&
  reportingWindow.startDate === expectedWindowStart &&
  reportingWindow.endDate === expectedWindowEnd &&
  isRecentRefresh &&
  articleRankings.articles.length >= 4 &&
  hasUniqueRankingSlugs &&
  rankingEntriesAreValid;

const rankedArticleSlugs = hasCurrentRanking
  ? rankedEntries.slice(0, 4).map(({ article }) => article.slug)
  : [];
const rankedArticleSet = new Set(rankedArticleSlugs);

const sortedArticles = hasCurrentRanking
  ? [
      ...rankedArticleSlugs.map((slug) => articleBySlug.get(slug)!),
      ...uniqueDateSortedArticles.filter((article) => !rankedArticleSet.has(article.slug)),
    ]
  : uniqueDateSortedArticles;

const Insights = () => (
  <div>
    <SEO
      title="Export & Import Insights | Market Access & Compliance"
      description="Evidence-led export and import insights for Indian and international trade professionals. Explore market opportunities, customs and regulatory changes, trade agreements, buyer risk and supply-chain developments."
      path="/insights"
      keywords="trade insights, export market research, trade compliance, customs, buyer due diligence, KYC, supply chain, international trade analysis"
    />
    <section className="bg-primary text-primary-foreground py-20">
      <div className="container text-center max-w-2xl">
        <h1 className="text-4xl font-bold mb-4">Export & Import Insights for Global Trade Professionals</h1>
        <p className="text-primary-foreground/70 text-lg">
          Expert perspectives on global trade, market trends, and export strategy.
        </p>
      </div>
    </section>

    <section className="container py-16">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {sortedArticles.map((a) => (
          <Link
            to={`/insights/${a.slug}`}
            key={a.slug}
            className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-md transition-shadow group"
          >
            <div className="h-44 overflow-hidden bg-secondary">
              <Picture
                avif={a.imageAvif}
                webp={a.imageWebp}
                src={a.image}
                alt={a.imageAlt}
                width={1024}
                height={640}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="p-6 space-y-3">
              <div className="flex items-center gap-2">
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${categoryColors[a.category] || "bg-secondary text-foreground"}`}>
                  {a.category}
                </span>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {a.readTime}
                </span>
              </div>
              <h3 className="font-semibold leading-snug group-hover:text-accent transition-colors">{a.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{a.excerpt}</p>
              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-muted-foreground">{a.date}</span>
                <span className="text-sm text-accent font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  </div>
);

export default Insights;
