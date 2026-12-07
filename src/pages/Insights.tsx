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
const rankedArticleSlugs = articleRankings.articles
  .slice(0, 4)
  .map((item) => item.slug)
  .filter((slug) => articles.some((article) => article.slug === slug));
const rankedArticleSet = new Set(rankedArticleSlugs);
const hasCurrentRanking =
  articleRankings.status === "ready" && rankedArticleSlugs.length === 4;

const sortedArticles = hasCurrentRanking
  ? [
      ...rankedArticleSlugs.map((slug) => articles.find((article) => article.slug === slug)!),
      ...dateSortedArticles.filter((article) => !rankedArticleSet.has(article.slug)),
    ]
  : dateSortedArticles;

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
