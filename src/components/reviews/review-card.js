"use client";

import { useState } from "react";
import { Stars } from "@/components/ui/stars";
import {
  CheckIcon,
  ClockIcon,
  FacebookIcon,
  GoogleIcon,
  LocationIcon,
  ReplyIcon,
} from "@/components/icons";
import { formatFullDate, formatRelative, initials } from "@/lib/format";
import { TODAY } from "@/lib/data";

/**
 * Sentiment is a pure function of the rating upstream (`sentimentOf`), so the
 * old sentiment pill restated a number the card already showed in two places.
 * The band now drives a rail down the card edge instead: a scanning cue for a
 * long queue, fully redundant with the stars and the numeral beside them, so
 * nothing is lost in greyscale or under CVD.
 */
const BAND = {
  positive: { label: "Positive", color: "var(--positive)" },
  neutral: { label: "Neutral", color: "var(--neutral)" },
  negative: { label: "Negative", color: "var(--negative)" },
};

const PLATFORM = {
  google: { label: "Google", Icon: GoogleIcon },
  facebook: { label: "Facebook", Icon: FacebookIcon },
};

/** How long the reply took, rounded to the unit a manager actually cares about. */
function lagLabel(reviewDate, replyDate) {
  const hours =
    (new Date(replyDate).getTime() - new Date(reviewDate).getTime()) / 3_600_000;
  if (!Number.isFinite(hours) || hours < 0) return null;
  if (hours < 1) return "under an hour";
  if (hours < 48) return `${Math.round(hours)}h`;
  return `${Math.round(hours / 24)}d`;
}

export function ReviewCard({ review }) {
  const [expanded, setExpanded] = useState(false);
  const [composing, setComposing] = useState(false);
  const [draft, setDraft] = useState("");
  // A submitted reply is held locally: in a real deployment this would be a
  // Server Function writing to the reviews store, with the sent state coming
  // back from the server rather than from component state.
  const [sentReply, setSentReply] = useState(null);

  const reply = sentReply ?? review.reply;
  const band = BAND[review.sentiment];
  const platform = PLATFORM[review.platform] ?? PLATFORM.google;
  const PlatformIcon = platform.Icon;
  const isLong = review.text.length > 220;
  const lag = reply ? lagLabel(review.date, reply.date) : null;
  const shopName = review.location?.name?.replace("Royal Enfield — ", "");

  function send(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setSentReply({ author: shopName ?? "You", date: TODAY, text });
    setDraft("");
    setComposing(false);
  }

  return (
    <article className="panel panel-sheen overflow-hidden transition-colors hover:border-hairline-strong">
      {/* Rating band, redundant with the stars — colour only ever adds speed. */}
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-[3px]"
        style={{ background: band.color }}
      />

      <div className="flex flex-col gap-3 p-4 pl-5 sm:p-5 sm:pl-6">
        <header className="flex items-start gap-3">
          {/* The platform rides on the avatar rather than taking its own line:
              it identifies the reviewer's source, not a fact about the review. */}
          <span className="relative shrink-0">
            <span
              aria-hidden="true"
              className="flex size-10 items-center justify-center rounded-full bg-surface-2 text-sm font-semibold text-ink-2"
            >
              {initials(review.author)}
            </span>
            <span
              aria-hidden="true"
              className="absolute -bottom-0.5 -right-0.5 flex size-[18px] items-center justify-center rounded-full bg-surface-1 ring-1 ring-hairline"
            >
              <PlatformIcon size={11} />
            </span>
          </span>

          <div className="min-w-0 flex-1">
            <h3 className="truncate text-sm font-semibold text-ink-1 sm:text-base">
              {review.author}
            </h3>
            <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-xs text-ink-3">
              <span>{platform.label}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={review.date}>{formatFullDate(review.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{formatRelative(review.date, TODAY)}</span>
            </p>
          </div>

          {/* Rating over status: the two things a queue is scanned for, both
              parked on the same right-hand edge so they line up down the list. */}
          <div className="flex shrink-0 flex-col items-end gap-1.5">
            <span className="flex items-center gap-1.5">
              <Stars rating={review.rating} size={13} />
              <span className="tnum text-sm font-semibold text-ink-1">
                {review.rating.toFixed(1)}
              </span>
            </span>
            <StatusChip reply={reply} lag={lag} />
          </div>
        </header>

        <div>
          <p
            className={`text-sm leading-relaxed text-ink-2 ${
              !expanded && isLong ? "line-clamp-3" : ""
            }`}
          >
            {review.text}
          </p>
          {isLong ? (
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
              className="mt-1.5 text-xs font-semibold text-accent-ink transition-colors hover:underline"
            >
              {expanded ? "Show less" : "Read more"}
            </button>
          ) : null}
        </div>

        {reply ? (
          <div className="relative rounded-xl bg-surface-2 px-3.5 py-2.5">
            <span
              aria-hidden="true"
              className="absolute inset-y-2.5 left-0 w-0.5 rounded-full bg-accent"
            />
            <p className="flex flex-wrap items-baseline gap-x-2 text-xs">
              <span className="font-semibold text-ink-1">{reply.author}</span>
              <span className="text-ink-3">
                replied{" "}
                <time dateTime={reply.date}>{formatFullDate(reply.date)}</time>
              </span>
            </p>
            <p className="mt-1 text-sm leading-relaxed text-ink-2">
              {reply.text}
            </p>
          </div>
        ) : null}

        {composing ? (
          <form onSubmit={send}>
            <label htmlFor={`reply-${review.id}`} className="sr-only">
              {`Reply to ${review.author}`}
            </label>
            <textarea
              id={`reply-${review.id}`}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              rows={3}
              autoFocus
              placeholder="Thank the reviewer, or offer to take this offline…"
              className="w-full resize-y rounded-xl border border-hairline bg-surface-2 px-3 py-2 text-sm text-ink-1 placeholder:text-ink-3 focus:border-accent focus:outline-none"
            />
            <div className="mt-2 flex items-center gap-2">
              <button
                type="submit"
                disabled={!draft.trim()}
                className="inline-flex h-9 items-center rounded-lg bg-accent-solid px-3.5 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-solid-hover disabled:cursor-not-allowed disabled:opacity-50"
              >
                Send reply
              </button>
              <button
                type="button"
                onClick={() => {
                  setComposing(false);
                  setDraft("");
                }}
                className="inline-flex h-9 items-center rounded-lg px-3 text-sm font-medium text-ink-2 transition-colors hover:bg-surface-2"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : null}
      </div>

      {/* The store line is provenance, not content: it sits on its own tinted
          strip below the rule so it stops competing with the review text, and
          it is one line rather than the three-line address block it was. */}
      <footer className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-hairline bg-surface-2/40 px-4 py-2.5 pl-5 sm:px-5 sm:pl-6">
        <p className="flex min-w-0 items-center gap-1.5 text-xs text-ink-3">
          <LocationIcon size={13} className="shrink-0" />
          <span className="truncate">
            <span className="font-medium text-ink-2">{shopName}</span>
            <span className="mx-1.5" aria-hidden="true">
              ·
            </span>
            {review.location?.city}
          </span>
          <span className="hidden shrink-0 sm:inline" aria-hidden="true">
            ·
          </span>
          <span className="hidden shrink-0 sm:inline">
            Store{" "}
            <span className="tnum font-medium text-ink-2">
              {review.location?.storeId}
            </span>
          </span>
        </p>

        {!reply && !composing ? (
          <button
            type="button"
            onClick={() => setComposing(true)}
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg bg-accent-solid px-3 text-xs font-semibold text-on-accent transition-colors hover:bg-accent-solid-hover"
          >
            <ReplyIcon size={14} />
            Reply
          </button>
        ) : null}
      </footer>
    </article>
  );
}

/**
 * Status is the one thing this queue exists to triage, so it gets a chip of its
 * own instead of being inferred from whether a reply block happens to render.
 * Colour sits on the glyph and the word carries the state, which keeps the chip
 * legible without it.
 */
function StatusChip({ reply, lag }) {
  if (reply) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-2 py-0.5 text-[11px] font-medium text-ink-2">
        <CheckIcon size={12} style={{ color: "var(--good)" }} />
        {lag ? `Replied in ${lag}` : "Replied"}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-2 py-0.5 text-[11px] font-semibold text-ink-1">
      <ClockIcon size={12} style={{ color: "var(--warning)" }} />
      Awaiting reply
    </span>
  );
}
