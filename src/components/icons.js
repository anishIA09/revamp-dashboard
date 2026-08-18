/**
 * Inline icon set. Stroke-based, 1.5px, inheriting `currentColor` so icons pick
 * up the surrounding text token instead of carrying their own colour.
 *
 * Every icon is `aria-hidden` — they always sit beside a real text label, which
 * is also what lets status colour never be the only signal.
 */

const base = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
  focusable: "false",
};

function Icon({ children, size, ...rest }) {
  return (
    <svg {...base} {...rest} width={size ?? base.width} height={size ?? base.height}>
      {children}
    </svg>
  );
}

export const HomeIcon = (p) => (
  <Icon {...p}>
    <path d="M3 10.5 12 3l9 7.5" />
    <path d="M5.5 9.5V20h13V9.5" />
    <path d="M9.5 20v-5.5h5V20" />
  </Icon>
);

export const CampaignIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="2.5" />
    <path d="M12 5.5a6.5 6.5 0 0 1 6.5 6.5M12 5.5A6.5 6.5 0 0 0 5.5 12" />
    <path d="M12 2a10 10 0 0 1 10 10M12 2A10 10 0 0 0 2 12" />
    <path d="M12 14.5V22" />
  </Icon>
);

export const StarIcon = ({ filled = false, size = 20, ...p }) => (
  <svg
    {...base}
    {...p}
    width={size}
    height={size}
    fill={filled ? "currentColor" : "none"}
  >
    <path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z" />
  </svg>
);

export const PostIcon = (p) => (
  <Icon {...p}>
    <rect x="4" y="3.5" width="16" height="17" rx="2.5" />
    <path d="M8 8.5h8M8 12.5h8M8 16.5h4" />
  </Icon>
);

export const LocationIcon = (p) => (
  <Icon {...p}>
    <path d="M12 21s6.5-5.6 6.5-10.4A6.5 6.5 0 0 0 5.5 10.6C5.5 15.4 12 21 12 21Z" />
    <circle cx="12" cy="10.3" r="2.4" />
  </Icon>
);

export const ReportIcon = (p) => (
  <Icon {...p}>
    <path d="M4.5 20.5h15" />
    <rect x="6" y="11" width="3.5" height="7" rx="1" />
    <rect x="11.5" y="7" width="3.5" height="11" rx="1" />
    <rect x="17" y="13.5" width="3.5" height="4.5" rx="1" />
  </Icon>
);

export const SettingsIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2.5v3M12 18.5v3M4.2 7.3l2.6 1.5M17.2 15.2l2.6 1.5M4.2 16.7l2.6-1.5M17.2 8.8l2.6-1.5" />
  </Icon>
);

export const UsersIcon = (p) => (
  <Icon {...p}>
    <circle cx="9.5" cy="8.5" r="3" />
    <path d="M3.5 20a6 6 0 0 1 12 0" />
    <path d="M16 5.7a3 3 0 0 1 0 5.6M17.5 20a6 6 0 0 0-1.7-4.2" />
  </Icon>
);

export const ChevronDown = (p) => (
  <Icon {...p}>
    <path d="M6 9.5l6 5.5 6-5.5" />
  </Icon>
);

export const ChevronLeft = (p) => (
  <Icon {...p}>
    <path d="M14.5 5.5 8 12l6.5 6.5" />
  </Icon>
);

export const ChevronRight = (p) => (
  <Icon {...p}>
    <path d="M9.5 5.5 16 12l-6.5 6.5" />
  </Icon>
);

/* Heavier stroke than the set default so the tick survives at 12px, but the
   size prop still has to be unpacked — spreading it onto the <svg> left every
   call site rendering at the 20px default. */
export const CheckIcon = ({ size, ...p }) => (
  <svg
    {...base}
    {...p}
    width={size ?? base.width}
    height={size ?? base.height}
    strokeWidth={2.5}
  >
    <path d="M4.5 12.5l5 5 10-11" />
  </svg>
);

export const ArrowUpRight = (p) => (
  <Icon {...p}>
    <path d="M7 17 17 7" />
    <path d="M9 7h8v8" />
  </Icon>
);

export const ArrowDownRight = (p) => (
  <Icon {...p}>
    <path d="M7 7l10 10" />
    <path d="M17 9v8H9" />
  </Icon>
);

export const MinusIcon = (p) => (
  <Icon {...p}>
    <path d="M6 12h12" />
  </Icon>
);

export const CalendarIcon = (p) => (
  <Icon {...p}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
    <path d="M3.5 10h17M8.5 3.5v3M15.5 3.5v3" />
  </Icon>
);

export const FilterIcon = (p) => (
  <Icon {...p}>
    <path d="M4 6.5h16M7 12h10M10 17.5h4" />
  </Icon>
);

export const MenuIcon = (p) => (
  <Icon {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Icon>
);

export const CloseIcon = (p) => (
  <Icon {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Icon>
);

export const ReplyIcon = (p) => (
  <Icon {...p}>
    <path d="M9 8.5 4.5 13 9 17.5" />
    <path d="M4.5 13h9a6 6 0 0 1 6 6v1" />
  </Icon>
);

export const ClockIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </Icon>
);

export const InboxIcon = (p) => (
  <Icon {...p}>
    <path d="M3.5 13.5 6 5.5h12l2.5 8" />
    <path d="M3.5 13.5h5l1 2.5h5l1-2.5h5v3.5a2 2 0 0 1-2 2H5.5a2 2 0 0 1-2-2Z" />
  </Icon>
);

export const TableIcon = (p) => (
  <Icon {...p}>
    <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
    <path d="M3.5 9.5h17M9.5 9.5v10M3.5 14.5h17" />
  </Icon>
);

export const ChartIcon = (p) => (
  <Icon {...p}>
    <path d="M4 19V5" />
    <path d="M4 15.5l4.5-4.5 3.5 3L20 6" />
  </Icon>
);

export const SunIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2.2M12 19.3v2.2M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6" />
  </Icon>
);

export const MoonIcon = (p) => (
  <Icon {...p}>
    <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
  </Icon>
);

export const SearchIcon = (p) => (
  <Icon {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4.5 4.5" />
  </Icon>
);

export const BellIcon = (p) => (
  <Icon {...p}>
    <path d="M6.5 10a5.5 5.5 0 0 1 11 0c0 4 1.5 5.5 1.5 5.5H5S6.5 14 6.5 10Z" />
    <path d="M10 19a2 2 0 0 0 4 0" />
  </Icon>
);

export const GoogleIcon = ({ size = 16, ...p }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
    {...p}
  >
    <path
      fill="#4285F4"
      d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.4Z"
    />
    <path
      fill="#34A853"
      d="M12 22c2.7 0 4.9-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1a5.9 5.9 0 0 1-5.6-4H3.1v2.6A10 10 0 0 0 12 22Z"
    />
    <path
      fill="#FBBC05"
      d="M6.4 14.1a6 6 0 0 1 0-3.8V7.7H3.1a10 10 0 0 0 0 8.9l3.3-2.5Z"
    />
    <path
      fill="#EA4335"
      d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.7l3.3 2.6A5.9 5.9 0 0 1 12 5.9Z"
    />
  </svg>
);

export const FacebookIcon = ({ size = 16, ...p }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
    {...p}
  >
    <path
      fill="#1877F2"
      d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.7-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12Z"
    />
  </svg>
);

export const LogoMark = ({ size = 28, ...p }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    aria-hidden="true"
    focusable="false"
    {...p}
  >
    <rect width="32" height="32" rx="9" fill="var(--accent)" />
    <path
      d="M10 20.5c1.8-6 4-9 6-9s4.2 3 6 9"
      stroke="#fff"
      strokeWidth="2.2"
      strokeLinecap="round"
      fill="none"
    />
    <circle cx="16" cy="21.5" r="2.2" fill="#fff" />
  </svg>
);
