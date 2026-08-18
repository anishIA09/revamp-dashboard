import Link from "next/link";

/**
 * Stand-in for the routes the sidebar links to but that are out of scope for
 * this page. A dead nav link is worse than an honest empty state, so each one
 * resolves to a real route that says what belongs there.
 */
export function PlaceholderPage({ title, description, Icon }) {
  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-col gap-1">
        <h1 className="text-xl font-semibold tracking-tight text-ink-1 sm:text-2xl">
          {title}
        </h1>
        <p className="text-sm text-ink-2">{description}</p>
      </header>

      <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-hairline-strong bg-surface-1 px-6 py-16 text-center">
        {Icon ? (
          <span className="flex size-12 items-center justify-center rounded-2xl bg-surface-2 text-ink-3">
            <Icon size={24} />
          </span>
        ) : null}
        <div>
          <p className="text-sm font-semibold text-ink-1">
            This section is not built yet
          </p>
          <p className="mx-auto mt-1 max-w-md text-sm text-ink-2">
            The Reviews workspace is the piece that has been designed and built
            out. It shows the patterns the rest of this product would follow.
          </p>
        </div>
        <Link
          href="/reviews"
          className="inline-flex h-9 items-center rounded-lg bg-accent-solid px-4 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-solid-hover"
        >
          Go to Reviews
        </Link>
      </div>
    </div>
  );
}
