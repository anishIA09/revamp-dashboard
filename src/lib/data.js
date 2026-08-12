/**
 * Mock data layer for the review-management workspace.
 *
 * In a real deployment this module would be the only thing that changes: each
 * function becomes a query against the reviews store, called from a Server
 * Component. Everything downstream already treats it as "data for one filter
 * slice", so the filter row keeps scoping every number on the page.
 *
 * Determinism matters here. All figures come from a seeded PRNG keyed on the
 * active filter, and the "current date" is a fixed constant, so the server
 * render and the client hydration produce byte-identical output.
 */

export const TODAY = "2026-08-12T00:00:00.000Z";

export const PLATFORMS = [
  { id: "all", label: "All platforms", short: "All" },
  { id: "google", label: "Google Business", short: "Google" },
  { id: "facebook", label: "Facebook", short: "Facebook" },
];

export const RANGES = [
  { id: "7d", label: "Last 7 days", compare: "previous 7 days", days: 7 },
  { id: "30d", label: "Last 30 days", compare: "previous 30 days", days: 30 },
  { id: "90d", label: "Last 90 days", compare: "previous 90 days", days: 90 },
  { id: "mtd", label: "Month to date", compare: "same period last month", days: 12 },
];

export const LOCATIONS = [
  { id: "all", name: "All locations", city: "", storeId: "" },
  {
    id: "alo",
    name: "Royal Enfield — Alo Automobile",
    address:
      "No 3711, Nowdapara, Krishnanagar to Karimpur Road, Tehatta, Nadia, West Bengal 741160",
    city: "Nadia",
    storeId: "9110122060",
  },
  {
    id: "speedwell",
    name: "Royal Enfield — Speedwell Motors",
    address: "DN-52, Sector V, Salt Lake City, Kolkata, West Bengal 700091",
    city: "Kolkata",
    storeId: "9110122061",
  },
  {
    id: "highway",
    name: "Royal Enfield — Highway Riders",
    address: "Sevoke Road, Opp. City Centre, Siliguri, West Bengal 734001",
    city: "Siliguri",
    storeId: "9110122062",
  },
  {
    id: "torque",
    name: "Royal Enfield — Torque Motors",
    address: "City Centre, Bidhannagar, Durgapur, West Bengal 713216",
    city: "Durgapur",
    storeId: "9110122063",
  },
];

export const SORTS = [
  { id: "latest", label: "Latest reviews first" },
  { id: "oldest", label: "Oldest reviews first" },
  { id: "rating-desc", label: "Rating: high to low" },
  { id: "rating-asc", label: "Rating: low to high" },
  { id: "unanswered", label: "Awaiting reply first" },
];

/* ------------------------------------------------------------------ *
 * Deterministic PRNG
 * ------------------------------------------------------------------ */

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ------------------------------------------------------------------ *
 * Review pool
 * ------------------------------------------------------------------ */

const REVIEW_POOL = [
  {
    id: "r-1",
    author: "Aman Raj",
    rating: 2,
    date: "2026-08-11T09:20:00.000Z",
    platform: "google",
    locationId: "alo",
    text: "Okay service centre. Zahir is one of the best mechanics I have ever seen and service manager Shyam's behaviour is great. I have brought my Meteor here for the last 7 services over 3 years. Update: since Zahir left, quality has dropped badly — the sales team cannot deliver on time and pushes accessories you did not ask for.",
    reply: null,
  },
  {
    id: "r-2",
    author: "Priya Sengupta",
    rating: 5,
    date: "2026-08-10T14:05:00.000Z",
    platform: "google",
    locationId: "speedwell",
    text: "Booked a Classic 350 and the whole handover was smooth. Rohit explained the finance options without any pressure and the delivery happened two days earlier than promised.",
    reply: {
      author: "Speedwell Motors",
      date: "2026-08-10T17:40:00.000Z",
      text: "Thank you Priya! Congratulations on the Classic 350 — we will see you at the first service.",
    },
  },
  {
    id: "r-3",
    author: "Sandeep Nair",
    rating: 4,
    date: "2026-08-09T07:45:00.000Z",
    platform: "facebook",
    locationId: "highway",
    text: "Good workshop and genuine parts, but the waiting area gets very crowded on Saturdays. Worth booking a slot in advance.",
    reply: null,
  },
  {
    id: "r-4",
    author: "Meghna Das",
    rating: 1,
    date: "2026-08-08T11:30:00.000Z",
    platform: "google",
    locationId: "torque",
    text: "Bike was returned with the same rattling noise I reported, and nobody called me back for four days. Paid a full service charge for nothing.",
    reply: null,
  },
  {
    id: "r-5",
    author: "Imran Sheikh",
    rating: 5,
    date: "2026-08-06T16:10:00.000Z",
    platform: "google",
    locationId: "alo",
    text: "Sorted out a stubborn electrical fault on my Himalayan that two other workshops gave up on. Fair pricing and they showed me the replaced parts.",
    reply: {
      author: "Alo Automobile",
      date: "2026-08-07T09:15:00.000Z",
      text: "Glad we could help, Imran. Thanks for trusting us with the Himalayan.",
    },
  },
  {
    id: "r-6",
    author: "Kavita Roy",
    rating: 3,
    date: "2026-08-04T10:00:00.000Z",
    platform: "facebook",
    locationId: "speedwell",
    text: "Service quality is fine, paperwork is slow. Took three visits to get the insurance transfer completed.",
    reply: null,
  },
  {
    id: "r-7",
    author: "Rahul Bhattacharya",
    rating: 5,
    date: "2026-08-02T08:25:00.000Z",
    platform: "google",
    locationId: "highway",
    text: "Test ride was arranged within ten minutes of walking in. Staff know the products properly and did not oversell.",
    reply: {
      author: "Highway Riders",
      date: "2026-08-02T12:00:00.000Z",
      text: "Thank you Rahul — hope to see you back for a booking soon!",
    },
  },
  {
    id: "r-8",
    author: "Farhan Ali",
    rating: 2,
    date: "2026-07-30T13:50:00.000Z",
    platform: "google",
    locationId: "speedwell",
    text: "Quoted 4,500 for a periodic service, final bill came to 7,200 with items I never approved. Ask for a written estimate before handing over your key.",
    reply: {
      author: "Speedwell Motors",
      date: "2026-08-01T10:20:00.000Z",
      text: "We are sorry about this, Farhan. Our service manager will call you today to review the bill line by line.",
    },
  },
  {
    id: "r-9",
    author: "Ananya Ghosh",
    rating: 4,
    date: "2026-07-28T09:05:00.000Z",
    platform: "facebook",
    locationId: "alo",
    text: "Friendly team and the bike came back properly washed. Only complaint is that the pickup window is very wide — I waited most of the morning.",
    reply: null,
  },
  {
    id: "r-10",
    author: "Vikram Singh",
    rating: 5,
    date: "2026-07-24T15:35:00.000Z",
    platform: "google",
    locationId: "torque",
    text: "Third bike I have bought from this showroom. Sourav handles the paperwork end to end and the accessories fitment is neat.",
    reply: null,
  },
  {
    id: "r-11",
    author: "Nusrat Jahan",
    rating: 3,
    date: "2026-07-18T12:15:00.000Z",
    platform: "google",
    locationId: "highway",
    text: "Average experience. The work was done correctly but nobody explained what was replaced until I asked twice.",
    reply: null,
  },
  {
    id: "r-12",
    author: "Debashis Pal",
    rating: 5,
    date: "2026-07-11T10:40:00.000Z",
    platform: "google",
    locationId: "alo",
    text: "Genuine RE spares, transparent labour charges and they stick to the promised time. This is how a service centre should run.",
    reply: {
      author: "Alo Automobile",
      date: "2026-07-11T18:05:00.000Z",
      text: "Thank you Debashis, that means a lot to the workshop team.",
    },
  },
  {
    id: "r-13",
    author: "Sristi Mondal",
    rating: 1,
    date: "2026-06-29T14:55:00.000Z",
    platform: "facebook",
    locationId: "torque",
    text: "Rude response when I asked about a delayed booking refund. Still waiting after five weeks.",
    reply: null,
  },
  {
    id: "r-14",
    author: "Arjun Menon",
    rating: 4,
    date: "2026-06-20T08:10:00.000Z",
    platform: "google",
    locationId: "speedwell",
    text: "Solid workshop for major jobs. Clutch overhaul on my Interceptor feels brand new. Slightly premium pricing but the work holds up.",
    reply: null,
  },
  {
    id: "r-15",
    author: "Tanvi Kapoor",
    rating: 5,
    date: "2026-06-14T11:25:00.000Z",
    platform: "google",
    locationId: "highway",
    text: "Bought riding gear here and the staff helped me size a jacket properly instead of pushing the most expensive one.",
    reply: {
      author: "Highway Riders",
      date: "2026-06-15T09:30:00.000Z",
      text: "Ride safe, Tanvi! Thanks for the kind words.",
    },
  },
  {
    id: "r-16",
    author: "Joydeep Saha",
    rating: 2,
    date: "2026-05-28T16:45:00.000Z",
    platform: "google",
    locationId: "alo",
    text: "Booked an online slot and still had to wait two hours. The slot system seems to be for show only.",
    reply: null,
  },
];

export function sentimentOf(rating) {
  if (rating >= 4) return "positive";
  if (rating === 3) return "neutral";
  return "negative";
}

/* ------------------------------------------------------------------ *
 * Synthetic backfill
 *
 * The 16 reviews above are the recent, hand-written ones. Behind them sits a
 * deterministic backfill so the aggregates have real volume to describe: every
 * number on the dashboard is then counted from the same array the feed renders,
 * which is what keeps the hero figure, the charts and the queue in agreement.
 * ------------------------------------------------------------------ */

const AUTHOR_FIRST = [
  "Rohit", "Sneha", "Abhishek", "Ritika", "Suman", "Pallavi", "Manoj", "Ayesha",
  "Dipankar", "Swati", "Karan", "Ishita", "Sourav", "Neha", "Bikash", "Trisha",
  "Gaurav", "Moumita", "Rajesh", "Ananya", "Subir", "Payal", "Amit", "Rupa",
  "Prakash", "Sohini", "Nitin", "Lopa", "Barun", "Jaya",
];

const AUTHOR_LAST = [
  "Sharma", "Ghosh", "Banerjee", "Roy", "Das", "Mukherjee", "Chatterjee",
  "Dutta", "Sen", "Bose", "Halder", "Mondal", "Saha", "Paul", "Biswas",
  "Chakraborty", "Nandi", "Sarkar", "Bhowmick", "Ganguly",
];

const COMMENTS = {
  5: [
    "Excellent service, the bike was ready before the promised time and the bill matched the estimate exactly.",
    "Very professional team. They walked me through every item on the job card before starting work.",
    "Best Royal Enfield workshop in the area. Genuine parts and no unnecessary upselling.",
    "Smooth booking experience and the delivery was handled well. Would recommend to other riders.",
    "Sorted a long-standing starting problem in one visit. Clear communication throughout.",
    "Great accessories counter and the fitment was neat. Staff know their products properly.",
  ],
  4: [
    "Good work overall, only the waiting time at pickup could be shorter.",
    "Solid service quality. Slightly on the expensive side but the work holds up.",
    "Happy with the job done. The wash at the end was a nice touch, though the seat was left dusty.",
    "Knowledgeable mechanics. Reception could be a little more responsive on calls.",
    "No complaints about the workshop, but the billing counter had a long queue.",
  ],
  3: [
    "Average experience. Work was completed but nobody explained what had been replaced.",
    "Service was fine, the paperwork took far longer than it should have.",
    "Mixed feelings — good mechanics, poor coordination at the front desk.",
    "Job was done correctly on the second attempt. First visit did not fix the issue.",
  ],
  2: [
    "Quoted one amount and billed another. Ask for a written estimate before handing over the key.",
    "Had to return twice for the same complaint. Not great for a periodic service.",
    "Booked a slot online and still waited two hours. The slot system does not seem to work.",
    "Bike came back with a scratch on the tank and nobody took responsibility.",
  ],
  1: [
    "Very poor service. The original problem was never fixed and nobody returned my calls.",
    "Rude staff at the service desk and no follow-up on a refund I was promised.",
    "Charged full price for work that was clearly not done. Very disappointing.",
    "Left the bike for three days and got it back in worse condition than before.",
  ],
};

const REPLY_TEMPLATES = [
  "Thank you for the feedback — we have shared it with the workshop team.",
  "We appreciate you taking the time to write in. See you at the next service!",
  "Sorry to hear this. Our service manager will call you to put it right.",
  "Thanks for the detailed note, it genuinely helps us improve.",
  "We are looking into this and will get back to you shortly.",
];

// Rating mix per location, so the location comparison has a real story.
const LOCATION_MIX = {
  alo: [0.46, 0.24, 0.11, 0.07, 0.12],
  speedwell: [0.38, 0.22, 0.13, 0.11, 0.16],
  highway: [0.55, 0.23, 0.09, 0.06, 0.07],
  torque: [0.31, 0.2, 0.14, 0.13, 0.22],
};

function buildBackfill() {
  const rand = mulberry32(hashString("caliper-review-backfill-v1"));
  const locationIds = Object.keys(LOCATION_MIX);
  const reviews = [];

  // 118 days of history at roughly 4 reviews a day.
  for (let day = 1; day <= 118; day++) {
    const perDay = 3 + Math.floor(rand() * 4);
    for (let n = 0; n < perDay; n++) {
      const locationId = locationIds[Math.floor(rand() * locationIds.length)];

      // Pick a rating from that location's mix.
      const roll = rand();
      const mix = LOCATION_MIX[locationId];
      let rating = 5;
      let acc = 0;
      for (let i = 0; i < mix.length; i++) {
        acc += mix[i];
        if (roll <= acc) {
          rating = 5 - i;
          break;
        }
      }

      const bank = COMMENTS[rating];
      const platform = rand() < 0.72 ? "google" : "facebook";
      const created = new Date(
        new Date(TODAY).getTime() -
          day * 86_400_000 +
          Math.floor(rand() * 20) * 3_600_000,
      );

      // Higher ratings get answered more often and faster — the response-time
      // and coverage metrics are then measured from these, not invented.
      const answered = rand() < (rating >= 4 ? 0.86 : 0.58);
      const replyLagHours = 1 + rand() * (rating <= 2 ? 40 : 18);

      reviews.push({
        id: `b-${day}-${n}`,
        author: `${AUTHOR_FIRST[Math.floor(rand() * AUTHOR_FIRST.length)]} ${
          AUTHOR_LAST[Math.floor(rand() * AUTHOR_LAST.length)]
        }`,
        rating,
        date: created.toISOString(),
        platform,
        locationId,
        text: bank[Math.floor(rand() * bank.length)],
        reply: answered
          ? {
              author:
                LOCATIONS.find((l) => l.id === locationId).name.replace(
                  "Royal Enfield — ",
                  "",
                ),
              date: new Date(
                created.getTime() + replyLagHours * 3_600_000,
              ).toISOString(),
              text: REPLY_TEMPLATES[Math.floor(rand() * REPLY_TEMPLATES.length)],
            }
          : null,
      });
    }
  }
  return reviews;
}

const ALL_REVIEWS = [...REVIEW_POOL, ...buildBackfill()];

/* ------------------------------------------------------------------ *
 * Aggregates for one filter slice
 *
 * Everything below is COUNTED from ALL_REVIEWS rather than generated
 * independently, so the hero figure, the charts, the stat tiles and the queue
 * can never contradict each other. Swap these bodies for real queries and the
 * components above do not change.
 * ------------------------------------------------------------------ */

const DAY_MS = 86_400_000;

function matchesFilters(review, { platform, location }) {
  if (platform !== "all" && review.platform !== platform) return false;
  if (location !== "all" && review.locationId !== location) return false;
  return true;
}

/** Reviews inside a window measured in days back from "today". */
function inWindow(reviews, fromDaysAgo, toDaysAgo) {
  const now = new Date(TODAY).getTime();
  const start = now - fromDaysAgo * DAY_MS;
  const end = now - toDaysAgo * DAY_MS;
  return reviews.filter((review) => {
    const at = new Date(review.date).getTime();
    return at >= start && at <= end;
  });
}

function ratingBreakdown(reviews) {
  const total = reviews.length;
  return [5, 4, 3, 2, 1].map((stars) => {
    const count = reviews.filter((review) => review.rating === stars).length;
    return { stars, count, share: total > 0 ? count / total : 0 };
  });
}

function averageRating(reviews) {
  if (reviews.length === 0) return 0;
  return reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
}

/** Median hours between a review and its reply, over the answered ones. */
function medianResponseHours(reviews) {
  const lags = reviews
    .filter((review) => review.reply)
    .map(
      (review) =>
        (new Date(review.reply.date).getTime() - new Date(review.date).getTime()) /
        3_600_000,
    )
    .sort((a, b) => a - b);
  if (lags.length === 0) return 0;
  const middle = Math.floor(lags.length / 2);
  return lags.length % 2 === 0
    ? (lags[middle - 1] + lags[middle]) / 2
    : lags[middle];
}

function percentChange(current, previous) {
  if (!previous) return 0;
  return ((current - previous) / previous) * 100;
}

/**
 * Bucket a window into points for the trend chart: one point per day for short
 * ranges, one per week at 90 days so the x-axis never becomes a comb.
 */
function bucketise(reviews, days, previousReviews) {
  // Keep roughly 7–13 points on the axis. Daily buckets over a month put ~5
  // reviews in each one, which reads as noise and squashes the y-axis to a
  // range of 8; three-day buckets show the same period as an actual trend.
  const bucketDays = days <= 14 ? 1 : days <= 31 ? 3 : 7;
  const count = Math.ceil(days / bucketDays);
  const now = new Date(TODAY).getTime();

  const countIn = (list, fromDaysAgo, toDaysAgo) =>
    list.filter((review) => {
      const at = new Date(review.date).getTime();
      return at >= now - fromDaysAgo * DAY_MS && at < now - toDaysAgo * DAY_MS;
    }).length;

  const points = [];
  for (let i = count - 1; i >= 0; i--) {
    const from = (i + 1) * bucketDays;
    const to = i * bucketDays;
    points.push({
      date: new Date(now - to * DAY_MS - (bucketDays - 1) * DAY_MS).toISOString(),
      current: countIn(reviews, from, to),
      // The comparison window is the same buckets shifted back one full period.
      previous: countIn(previousReviews, from, to),
    });
  }
  return points;
}

/** A metric sampled over the window, for the stat-tile sparklines. */
function sampleOverWindow(reviews, days, compute, samples = 12) {
  const step = days / samples;
  const out = [];
  for (let i = samples; i >= 1; i--) {
    const slice = inWindow(reviews, days, days - i * step);
    out.push(compute(slice));
  }
  return out;
}

export function getDashboardData({
  range = "30d",
  platform = "all",
  location = "all",
} = {}) {
  const rangeMeta = RANGES.find((r) => r.id === range) ?? RANGES[1];
  const days = rangeMeta.days;

  const scoped = ALL_REVIEWS.filter((review) =>
    matchesFilters(review, { platform, location }),
  );

  const current = inWindow(scoped, days, 0);
  const previous = inWindow(scoped, days * 2, days);
  // Shift the comparison window forward so its buckets line up with the
  // current one, which is what lets both series share a single x-axis.
  const previousShifted = previous.map((review) => ({
    ...review,
    date: new Date(new Date(review.date).getTime() + days * DAY_MS).toISOString(),
  }));

  const total = current.length;
  const previousTotal = previous.length;

  const positive = current.filter((r) => r.rating >= 4).length;
  const negative = current.filter((r) => r.rating <= 2).length;
  const neutral = total - positive - negative;
  const previousPositiveShare =
    previousTotal > 0
      ? previous.filter((r) => r.rating >= 4).length / previousTotal
      : 0;

  const answered = current.filter((r) => r.reply).length;
  const pending = total - answered;
  const previousAnswered = previous.filter((r) => r.reply).length;
  const previousPending = previousTotal - previousAnswered;

  const responseRate = total > 0 ? answered / total : 0;
  const previousResponseRate = previousTotal > 0 ? previousAnswered / previousTotal : 0;

  const average = averageRating(current);
  const previousAverage = averageRating(previous);

  const responseHours = medianResponseHours(current);
  const previousResponseHours = medianResponseHours(previous);

  // Per-location volumes for the location comparison chart.
  const byLocation = LOCATIONS.filter((l) => l.id !== "all")
    .map((entry) => {
      const forLocation = current.filter((r) => r.locationId === entry.id);
      return {
        id: entry.id,
        label: entry.name.replace("Royal Enfield — ", ""),
        city: entry.city,
        count: forLocation.length,
        average: averageRating(forLocation),
        pending: forLocation.filter((r) => !r.reply).length,
      };
    })
    .sort((a, b) => b.count - a.count);

  return {
    filters: { range, platform, location },
    rangeMeta,
    trend: bucketise(current, days, previousShifted),
    totals: {
      total,
      previousTotal,
      delta: percentChange(total, previousTotal),
    },
    sentiment: {
      positive,
      neutral,
      negative,
      total,
      positiveShare: total > 0 ? positive / total : 0,
      positiveShareDelta:
        (total > 0 ? positive / total : 0) * 100 - previousPositiveShare * 100,
    },
    ratings: ratingBreakdown(current),
    average,
    averageDelta: average - previousAverage,
    coverage: {
      answered,
      pending,
      total,
      rate: responseRate,
      previousRate: previousResponseRate,
    },
    byLocation,
    tiles: {
      average: {
        value: average,
        delta: percentChange(average, previousAverage),
        spark: sampleOverWindow(scoped, days, averageRating),
      },
      responseRate: {
        value: responseRate,
        delta: percentChange(responseRate, previousResponseRate),
        spark: sampleOverWindow(scoped, days, (slice) =>
          slice.length > 0 ? slice.filter((r) => r.reply).length / slice.length : 0,
        ),
      },
      pending: {
        value: pending,
        delta: percentChange(pending, previousPending),
        spark: sampleOverWindow(scoped, days, (slice) =>
          slice.filter((r) => !r.reply).length,
        ),
      },
      responseTime: {
        value: responseHours,
        delta: percentChange(responseHours, previousResponseHours),
        spark: sampleOverWindow(scoped, days, medianResponseHours),
      },
    },
  };
}

/** The review feed for the same slice. */
export function getReviews({
  range = "30d",
  platform = "all",
  location = "all",
} = {}) {
  const rangeMeta = RANGES.find((r) => r.id === range) ?? RANGES[1];

  return inWindow(
    ALL_REVIEWS.filter((review) => matchesFilters(review, { platform, location })),
    rangeMeta.days,
    0,
  ).map((review) => ({
    ...review,
    sentiment: sentimentOf(review.rating),
    location: LOCATIONS.find((l) => l.id === review.locationId),
  }));
}

export function sortReviews(reviews, sortId) {
  const list = [...reviews];
  switch (sortId) {
    case "oldest":
      return list.sort((a, b) => new Date(a.date) - new Date(b.date));
    case "rating-desc":
      return list.sort(
        (a, b) => b.rating - a.rating || new Date(b.date) - new Date(a.date),
      );
    case "rating-asc":
      return list.sort(
        (a, b) => a.rating - b.rating || new Date(b.date) - new Date(a.date),
      );
    case "unanswered":
      return list.sort(
        (a, b) =>
          Number(Boolean(a.reply)) - Number(Boolean(b.reply)) ||
          new Date(b.date) - new Date(a.date),
      );
    default:
      return list.sort((a, b) => new Date(b.date) - new Date(a.date));
  }
}
