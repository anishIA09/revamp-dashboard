import { ChartCard, DataTable } from "@/components/ui/chart-card";
import { TrendChart } from "@/components/charts/trend-chart";
import { SentimentBar } from "@/components/charts/sentiment-bar";
import { CoverageMeter } from "@/components/charts/coverage-meter";
import { StatStrip, StatTile } from "@/components/stat-tile";
import { Stars } from "@/components/ui/stars";
import { Delta } from "@/components/ui/delta";
import {
  FilterProvider,
  PendingFrame,
} from "@/components/reviews/filter-provider";
import { FilterBar } from "@/components/reviews/filter-bar";
import { RatingBreakdown } from "@/components/reviews/rating-breakdown";
import { LocationBreakdown } from "@/components/reviews/location-breakdown";
import { SortMenu } from "@/components/reviews/sort-menu";
import { ReviewCard } from "@/components/reviews/review-card";
import { Pagination } from "@/components/reviews/pagination";
import { getDashboardData, getReviews, sortReviews, LOCATIONS } from "@/lib/data";
import { PAGE_SIZE, parseFilters } from "@/lib/filters";
import { formatDayMonth, formatNumber, formatPercent } from "@/lib/format";
import {
  ClockIcon,
  InboxIcon,
  ReplyIcon,
  StarIcon,
} from "@/components/icons";

export const metadata = {
  title: "Reviews",
  description:
    "Monitor review volume, sentiment and response coverage across every location, and reply from one queue.",
};

/**
 * `searchParams` is a Promise in this version of Next.js — synchronous access
 * was removed in 16 — so the page is async and awaits it before deriving the
 * slice every card below renders against.
 */
export default async function ReviewsPage({ searchParams }) {
  const filters = parseFilters(await searchParams);
  const data = getDashboardData(filters);

  const matching = getReviews(filters).filter((review) =>
    filters.rating ? review.rating === filters.rating : true,
  );
  const sorted = sortReviews(matching, filters.sort);

  const totalItems = sorted.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const page = Math.min(filters.page, totalPages);
  const visible = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const { rangeMeta, totals, sentiment, ratings, tiles, coverage, byLocation } =
    data;
  const location = LOCATIONS.find((item) => item.id === filters.location);

  return (
    <FilterProvider filters={filters}>
      <div className="flex flex-col gap-5">
        <header className="flex flex-col gap-1">
          <h1 className="text-xl font-semibold tracking-tight text-ink-1 sm:text-2xl">
            Reviews
          </h1>
          <p className="text-sm text-ink-2">
            {location.id === "all"
              ? "Every review across your locations, with the replies still outstanding."
              : `Reviews for ${location.name.replace("Royal Enfield — ", "")}, ${location.city}.`}
          </p>
        </header>

        <FilterBar />

        <PendingFrame className="flex flex-col gap-4">
          {/* Row 1 — the hero number and the shape of the period. */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <ChartCard
              className="lg:col-span-8"
              glow
              title="Review volume"
              subtitle={`${rangeMeta.label} vs ${rangeMeta.compare}`}
              table={
                <div className="scroll-subtle max-h-64 overflow-y-auto">
                  <DataTable
                    caption="Review volume by period"
                    columns={["Date", "This period", rangeMeta.compare]}
                    rows={data.trend.map((point) => [
                      formatDayMonth(point.date),
                      formatNumber(point.current),
                      formatNumber(point.previous),
                    ])}
                  />
                </div>
              }
            >
              {/* The one hero figure on the page: proportional figures, the
                  same sans as everything else, never a display face. */}
              <div className="mb-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <p className="text-5xl font-semibold leading-none tracking-tight text-ink-1">
                  {formatNumber(totals.total)}
                </p>
                <span className="text-sm text-ink-3">reviews</span>
                <Delta value={totals.delta} period={rangeMeta.compare} />
              </div>
              <TrendChart
                points={data.trend}
                currentLabel="This period"
                compareLabel={
                  rangeMeta.compare.charAt(0).toUpperCase() +
                  rangeMeta.compare.slice(1)
                }
              />
            </ChartCard>

            <ChartCard
              className="lg:col-span-4"
              title="Sentiment"
              subtitle={`${formatNumber(sentiment.total)} reviews, leaning positive`}
              bodyClassName="flex-1"
              table={
                <DataTable
                  caption="Reviews by sentiment"
                  columns={["Sentiment", "Reviews", "Share"]}
                  rows={[
                    [
                      "Positive",
                      formatNumber(sentiment.positive),
                      formatPercent(sentiment.positive / sentiment.total),
                    ],
                    [
                      "Neutral",
                      formatNumber(sentiment.neutral),
                      formatPercent(sentiment.neutral / sentiment.total),
                    ],
                    [
                      "Negative",
                      formatNumber(sentiment.negative),
                      formatPercent(sentiment.negative / sentiment.total),
                    ],
                  ]}
                />
              }
            >
              <div className="mb-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <p className="text-4xl font-semibold leading-none tracking-tight text-ink-1">
                  {formatPercent(sentiment.positiveShare)}
                </p>
                <p className="text-sm text-ink-2">positive</p>
              </div>
              <SentimentBar
                positive={sentiment.positive}
                neutral={sentiment.neutral}
                negative={sentiment.negative}
                total={sentiment.total}
              />
            </ChartCard>
          </div>

          {/* Row 2 — the supporting numbers, each with its own trend, joined
              into one strip because they share a period and a subject. */}
          <StatStrip>
            <StatTile
              label="Average rating"
              value={tiles.average.value.toFixed(1)}
              suffix="/ 5"
              delta={tiles.average.delta}
              period={rangeMeta.compare}
              spark={tiles.average.spark}
              accent="var(--tile-1)"
              Icon={StarIcon}
            />
            <StatTile
              label="Reply coverage"
              value={formatPercent(tiles.responseRate.value)}
              delta={tiles.responseRate.delta}
              period={rangeMeta.compare}
              spark={tiles.responseRate.spark}
              accent="var(--tile-2)"
              Icon={ReplyIcon}
            />
            <StatTile
              label="Awaiting reply"
              value={formatNumber(tiles.pending.value)}
              delta={tiles.pending.delta}
              period={rangeMeta.compare}
              goodWhenUp={false}
              spark={tiles.pending.spark}
              accent="var(--tile-4)"
              Icon={InboxIcon}
            />
            <StatTile
              label="Median first reply"
              value={tiles.responseTime.value.toFixed(1)}
              suffix="hrs"
              delta={tiles.responseTime.delta}
              period={rangeMeta.compare}
              goodWhenUp={false}
              spark={tiles.responseTime.spark}
              accent="var(--tile-3)"
              Icon={ClockIcon}
            />
          </StatStrip>

          {/* Row 3 — the queue, with the breakdowns that scope it alongside. */}
          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12">
            <section
              aria-label="Review queue"
              className="flex flex-col gap-3 lg:col-span-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base font-semibold text-ink-1">
                  Review queue
                  <span className="ml-2 tnum text-sm font-normal text-ink-3">
                    {formatNumber(totalItems)}
                    {totalItems === 1 ? " review" : " reviews"}
                  </span>
                </h2>
                <SortMenu />
              </div>

              {visible.length > 0 ? (
                <>
                  <ul className="flex flex-col gap-3">
                    {visible.map((review) => (
                      <li key={review.id}>
                        <ReviewCard review={review} />
                      </li>
                    ))}
                  </ul>
                  <Pagination
                    page={page}
                    totalPages={totalPages}
                    totalItems={totalItems}
                    pageSize={PAGE_SIZE}
                  />
                </>
              ) : (
                <div className="panel border-dashed px-6 py-12 text-center">
                  <p className="text-sm font-semibold text-ink-1">
                    No reviews match these filters
                  </p>
                  <p className="mx-auto mt-1 max-w-sm text-sm text-ink-2">
                    Try widening the date range, clearing the rating refinement,
                    or switching platform.
                  </p>
                </div>
              )}
            </section>

            {/* The breakdowns follow the queue on scroll, so the controls that
                scope it stay reachable however far down the list you are. */}
            <div className="flex flex-col gap-4 lg:col-span-4 lg:sticky lg:top-24">
              <ChartCard
                title="Rating distribution"
                subtitle="Select a band to filter the queue"
                table={
                  <DataTable
                    caption="Reviews by star rating"
                    columns={["Rating", "Reviews", "Share"]}
                    rows={ratings.map((rating) => [
                      `${rating.stars} star`,
                      formatNumber(rating.count),
                      formatPercent(rating.share),
                    ])}
                  />
                }
                footer={
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs text-ink-3">Average rating</span>
                    <span className="flex items-center gap-2">
                      <Stars rating={data.average} size={14} />
                      <span className="tnum text-sm font-semibold text-ink-1">
                        {data.average.toFixed(1)}
                      </span>
                    </span>
                  </div>
                }
              >
                <RatingBreakdown ratings={ratings} />
              </ChartCard>

              <ChartCard
                title="Reply coverage"
                subtitle="Answered against the period total"
                table={
                  <DataTable
                    caption="Reply coverage"
                    columns={["State", "Reviews", "Share"]}
                    rows={[
                      [
                        "Answered",
                        formatNumber(coverage.answered),
                        formatPercent(coverage.rate),
                      ],
                      [
                        "Awaiting reply",
                        formatNumber(coverage.pending),
                        formatPercent(1 - coverage.rate),
                      ],
                    ]}
                  />
                }
              >
                <CoverageMeter {...coverage} />
              </ChartCard>

              <ChartCard
                title="Reviews by location"
                subtitle="Select a location to scope the page"
                table={
                  <DataTable
                    caption="Reviews by location"
                    columns={["Location", "Reviews", "Rating"]}
                    rows={byLocation.map((entry) => [
                      entry.label,
                      formatNumber(entry.count),
                      entry.average.toFixed(1),
                    ])}
                  />
                }
              >
                <LocationBreakdown locations={byLocation} />
              </ChartCard>
            </div>
          </div>
        </PendingFrame>
      </div>
    </FilterProvider>
  );
}
