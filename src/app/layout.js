import { Geist } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/app-shell";
import { getDashboardData } from "@/lib/data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "Caliper — local marketing workspace",
    template: "%s · Caliper",
  },
  description:
    "Manage campaigns, locations and review responses across every store from one workspace.",
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f6fa" },
    { media: "(prefers-color-scheme: dark)", color: "#08080b" },
  ],
};

/**
 * Apply the stored theme before first paint.
 *
 * Dark is the default, so an unstamped document is already correct and there is
 * no flash for a first-time visitor. This only matters for someone who has
 * chosen light or "match system". `suppressHydrationWarning` on <html> covers
 * the attribute this script sets outside React's knowledge.
 */
const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem('caliper-theme');
    if (stored === 'light' || stored === 'dark' || stored === 'system') {
      document.documentElement.setAttribute('data-theme', stored);
    }
  } catch (error) {}
})();
`;

export default function RootLayout({ children }) {
  // Counted from the same source the dashboard reads, so the nav badge and the
  // "Pending replies" tile always agree on the default slice.
  const { coverage } = getDashboardData({});

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full font-sans">
        <AppShell badges={{ reviews: coverage.pending }}>{children}</AppShell>
      </body>
    </html>
  );
}
