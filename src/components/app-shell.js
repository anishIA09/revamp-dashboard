"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  BellIcon,
  CampaignIcon,
  ChevronDown,
  CloseIcon,
  HomeIcon,
  LocationIcon,
  LogoMark,
  MenuIcon,
  PostIcon,
  ReportIcon,
  SettingsIcon,
  StarIcon,
  UsersIcon,
} from "@/components/icons";

const NAV = [
  {
    label: "General",
    items: [
      { href: "/dashboard", label: "Dashboard", Icon: HomeIcon },
      { href: "/campaigns", label: "Campaigns", Icon: CampaignIcon },
      { href: "/reviews", label: "Reviews", Icon: StarIcon, badgeKey: "reviews" },
      { href: "/posts", label: "Posts", Icon: PostIcon },
      { href: "/locations", label: "Locations", Icon: LocationIcon },
      { href: "/reports", label: "Reports", Icon: ReportIcon },
    ],
  },
  {
    label: "Other links",
    items: [
      { href: "/settings", label: "Settings", Icon: SettingsIcon },
      { href: "/users", label: "Users", Icon: UsersIcon },
    ],
  },
];

/**
 * `badges` is counted on the server and passed in, rather than hard-coded here,
 * so the number beside "Reviews" is the same pending count the dashboard shows.
 */
export function AppShell({ children, badges = {} }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();
  const triggerRef = useRef(null);
  const closeRef = useRef(null);

  // Escape closes; the page behind must not scroll while the drawer is open.
  useEffect(() => {
    if (!drawerOpen) return;
    function onKeyDown(event) {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [drawerOpen]);

  return (
    <div className="min-h-dvh bg-plane">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface-1 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink-1 focus:shadow-pop"
      >
        Skip to content
      </a>

      {/* Desktop rail */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-hairline lg:bg-surface-1">
        <SidebarContent pathname={pathname} badges={badges} />
      </div>

      {/* Mobile drawer */}
      {drawerOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-black/45"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            className="absolute inset-y-0 left-0 flex w-70 max-w-[85vw] flex-col border-r border-hairline bg-surface-1 shadow-pop"
          >
            <SidebarContent
              pathname={pathname}
              badges={badges}
              onClose={() => setDrawerOpen(false)}
              onNavigate={() => setDrawerOpen(false)}
              closeRef={closeRef}
            />
          </div>
        </div>
      ) : null}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b border-hairline bg-plane/85 backdrop-blur-md">
          <div className="mx-auto flex h-14 max-w-[100rem] items-center gap-2 px-4 sm:gap-3 sm:px-6 lg:h-16 lg:px-8">
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation"
              className="inline-flex size-9 items-center justify-center rounded-lg border border-hairline bg-surface-1 text-ink-2 transition-colors hover:bg-surface-2 lg:hidden"
            >
              <MenuIcon size={18} />
            </button>

            <div className="lg:hidden">
              <LogoMark size={26} />
            </div>

            <nav aria-label="Breadcrumb" className="hidden min-w-0 lg:block">
              <ol className="flex items-center gap-2 text-sm">
                <li className="text-ink-3">Workspace</li>
                <li aria-hidden="true" className="text-ink-3">
                  /
                </li>
                <li className="font-medium text-ink-1">{crumb(pathname)}</li>
              </ol>
            </nav>

            <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                className="relative inline-flex size-9 items-center justify-center rounded-lg border border-hairline bg-surface-1 text-ink-2 transition-colors hover:bg-surface-2"
                aria-label="Notifications, 3 unread"
              >
                <BellIcon size={17} />
                <span
                  aria-hidden="true"
                  className="absolute right-2 top-2 size-1.5 rounded-full bg-accent ring-2 ring-surface-1"
                />
              </button>
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main id="main" className="mx-auto max-w-[100rem] px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}

/** Current section name for the breadcrumb, taken from the nav definition. */
function crumb(pathname) {
  for (const group of NAV) {
    const match = group.items.find((item) => item.href === pathname);
    if (match) return match.label;
  }
  return "Reviews";
}

function SidebarContent({ pathname, badges = {}, onClose, onNavigate, closeRef }) {
  return (
    <>
      <div className="flex h-14 shrink-0 items-center justify-between gap-2 px-4 lg:h-16 lg:px-5">
        <Link
          href="/reviews"
          onClick={onNavigate}
          className="flex items-center gap-2 rounded-lg text-lg font-semibold tracking-tight text-ink-1"
        >
          <LogoMark size={28} />
          caliper
        </Link>
        {onClose ? (
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="inline-flex size-9 items-center justify-center rounded-lg text-ink-2 transition-colors hover:bg-surface-2 lg:hidden"
          >
            <CloseIcon size={18} />
          </button>
        ) : null}
      </div>

      <nav
        aria-label="Main"
        className="scroll-subtle flex-1 overflow-y-auto px-3 pb-4 lg:px-4"
      >
        {NAV.map((group) => (
          <div key={group.label} className="mb-6 last:mb-0">
            <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-wider text-ink-3">
              {group.label}
            </p>
            <ul className="space-y-0.5">
              {group.items.map(({ href, label, Icon, badgeKey }) => {
                const active = pathname === href;
                const badge = badgeKey ? badges[badgeKey] : null;
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={`relative flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm transition-colors ${
                        active
                          ? "bg-accent-wash font-semibold text-ink-1"
                          : "font-medium text-ink-2 hover:bg-surface-2 hover:text-ink-1"
                      }`}
                    >
                      {active ? (
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-accent"
                        />
                      ) : null}
                      <Icon
                        size={18}
                        className={active ? "text-accent" : "text-ink-3"}
                      />
                      <span className="truncate">{label}</span>
                      {badge ? (
                        <span
                          className="tnum ml-auto rounded-full px-1.5 py-0.5 text-[11px] font-semibold"
                          style={{
                            background: "var(--accent-wash)",
                            color: "var(--accent-ink)",
                          }}
                        >
                          {badge}
                          <span className="sr-only"> awaiting reply</span>
                        </span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="shrink-0 border-t border-hairline p-3 lg:p-4">
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-xl border border-hairline bg-surface-1 p-2 text-left transition-colors hover:bg-surface-2"
        >
          <span className="relative shrink-0">
            <span className="flex size-9 items-center justify-center rounded-full bg-accent-solid text-sm font-semibold text-on-accent">
              DS
            </span>
            <span
              aria-hidden="true"
              className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full bg-good ring-2 ring-surface-1"
            />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold text-ink-1">
              Dhaval Shah
            </span>
            <span className="block truncate text-xs text-ink-3">
              dhaval@ia.com
            </span>
          </span>
          <ChevronDown size={16} className="shrink-0 text-ink-3" />
        </button>
      </div>
    </>
  );
}
