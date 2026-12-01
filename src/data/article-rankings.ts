export type ArticleRankingStatus = "collecting" | "ready" | "no_data";

export type ArticleRanking = {
  slug: string;
  pageViews: number;
  publicationDate: string;
};

export type ArticleRankings = {
  status: ArticleRankingStatus;
  metric: "screenPageViews";
  channelScope: "all";
  reportingWindow: {
    startDate: string;
    endDate: string;
    periodDays: 28;
  } | null;
  refreshedAt: string | null;
  articles: ArticleRanking[];
};

// The weekly Google Analytics Data API workflow replaces this snapshot.
// Until a complete 28-day post-install window is available, Insights keeps
// its existing publication-date ordering.
export const articleRankings: ArticleRankings = {
  status: "collecting",
  metric: "screenPageViews",
  channelScope: "all",
  reportingWindow: null,
  refreshedAt: null,
  articles: [],
};
