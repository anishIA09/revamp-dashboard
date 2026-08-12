"use client";

import { useState } from "react";
import { Stars } from "@/components/ui/stars";
import {
  CheckIcon,
  FacebookIcon,
  GoogleIcon,
  LocationIcon,
  ReplyIcon,
} from "@/components/icons";
import { formatFullDate, formatRelative, initials } from "@/lib/format";
import { TODAY } from "@/lib/data";

const SENTIMENT = {
  positive: { label: "Positive", color: "var(--positive)" },
  neutral: { label: "Neutral", color: "var(--neutral)" },
  negative: { label: "Negative", color: "var(--negative)" },
};

export function ReviewCard({ review }) {
  const [expanded, setExpanded] = useState(false);
  const [composing, setComposing] = useState(false);
  const [draft, setDraft] = useState("");
  // A submitted reply is held locally: in a real deployment this would be a
  // Server Function writing to the reviews store, with the sent state coming
  // back from the server rather than from component state.
  const [sentReply, setSentReply] = useState(null);

  const reply = sentReply ?? review.reply;
  const sentiment = SENTIMENT[review.sentiment];
  const isLong = review.text.length > 220;

  function send(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setSentReply({
      author: review.location?.name?.replace("Royal Enfield — ", "") ?? "You",
      date: TODAY,
      text,
    });
    setDraft("");
    setComposing(false);
  }

  return (
    <article className="rounded-2xl border border-hairline bg-surface-1 p-4 shadow-card sm:p-5">
      <header className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-2 text-xs font-semibold text-ink-2 sm:size-10 sm:text-sm"
        >
          {initials(review.author)}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="text-sm font-semibold text-ink-1 sm:text-base">
              {review.author}
            </h3>
            <span className="inline-flex items-center gap-1 text-xs text-ink-3">
              {review.platform === "google" ? (
                <GoogleIcon size={13} />
              ) : (
                <FacebookIcon size={13} />
              )}
              {review.platform === "google" ? "Google" : "Facebook"}
            </span>
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
            <Stars rating={review.rating} size={14} />
            <span className="text-xs text-ink-3">
              <time dateTime={review.date}>{formatFullDate(review.date)}</time>
              <span className="mx-1.5" aria-hidden="true">
                ·
              </span>
              {formatRelative(review.date, TODAY)}
            </span>
          </div>
        </div>

        {/* Sentiment as a dot plus a word: the colour is a cue, the label is
            the information, so it survives greyscale and CVD alike. */}
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-surface-2 px-2 py-1 text-[11px] font-medium text-ink-2">
          <span
            aria-hidden="true"
            className="size-2 rounded-full"
            style={{ background: sentiment.color }}
          />
          {sentiment.label}
        </span>
      </header>

      <div className="mt-3">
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
        <div className="mt-3 rounded-xl border-l-2 border-l-accent bg-surface-2 px-3 py-2.5">
          <p className="flex flex-wrap items-center gap-x-2 text-xs font-semibold text-ink-1">
            {reply.author}
            <span className="inline-flex items-center gap-1 font-medium text-good-ink">
              <CheckIcon size={12} />
              Replied
            </span>
            <time className="font-normal text-ink-3" dateTime={reply.date}>
              {formatFullDate(reply.date)}
            </time>
          </p>
          <p className="mt-1 text-sm leading-relaxed text-ink-2">{reply.text}</p>
        </div>
      ) : null}

      {composing ? (
        <form onSubmit={send} className="mt-3">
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
            className="w-full resize-y rounded-xl border border-hairline bg-surface-1 px-3 py-2 text-sm text-ink-1 placeholder:text-ink-3 focus:border-accent focus:outline-none"
          />
          <div className="mt-2 flex items-center gap-2">
            <button
              type="submit"
              disabled={!draft.trim()}
              className="inline-flex h-9 items-center rounded-lg bg-accent px-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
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

      <footer className="mt-4 flex flex-col gap-3 border-t border-hairline pt-3 sm:flex-row sm:items-end sm:justify-between">
        <p className="flex min-w-0 items-start gap-1.5 text-xs leading-relaxed text-ink-3">
          <LocationIcon size={14} className="mt-px shrink-0" />
          <span className="min-w-0">
            <span className="font-medium text-ink-2">{review.location?.name}</span>
            <span className="block sm:inline sm:before:mx-1.5 sm:before:content-['·']">
              {review.location?.address}
            </span>
            <span className="mt-0.5 block">
              Store ID{" "}
              <span className="tnum font-medium text-ink-2">
                {review.location?.storeId}
              </span>
            </span>
          </span>
        </p>

        {!reply && !composing ? (
          <button
            type="button"
            onClick={() => setComposing(true)}
            className="inline-flex h-9 shrink-0 items-center gap-2 self-start rounded-lg bg-accent px-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover sm:self-auto"
          >
            <ReplyIcon size={16} />
            Reply
          </button>
        ) : null}
      </footer>
    </article>
  );
}
