"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { countUnreadNotifications } from "@/lib/notifications";

function IconHome({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function IconCalendar({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function IconUser({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function IconBell({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}

const items = [
  { href: "/", label: "Today", Icon: IconHome },
  { href: "/notifications", label: "Alerts", Icon: IconBell },
  { href: "/history", label: "History", Icon: IconCalendar },
  { href: "/profile", label: "Profile", Icon: IconUser },
] as const;

export function MobileNav() {
  const pathname = usePathname();
  const unreadCount = countUnreadNotifications();

  return (
    <nav
      className="absolute bottom-0 left-0 right-0 z-10 flex justify-center px-4 pb-4 pt-2"
      aria-label="Main navigation"
    >
      <div className="flex w-full max-w-[360px] items-stretch justify-between gap-1 rounded-[1.25rem] border border-[var(--hairline)] bg-white/80 px-2 py-2 backdrop-blur-md">
        {items.map(({ href, label, Icon }) => {
          const active =
            href === "/"
              ? pathname === "/"
              : pathname.startsWith(href);
          const showBadge = href === "/notifications" && unreadCount > 0;

          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-1 flex-col items-center gap-1 rounded-xl py-1 transition ${
                active
                  ? "text-[var(--accent)]"
                  : "text-[#94a3b8] hover:text-[#64748b]"
              }`}
              aria-current={active ? "page" : undefined}
            >
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-full ${
                  active ? "bg-[var(--accent-muted)]" : ""
                }`}
              >
                <Icon />
                {showBadge ? (
                  <span
                    className="ml-[-8px] mt-[-18px] inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-[var(--warning)] px-1 text-[10px] font-bold leading-none text-white"
                    aria-label={`${unreadCount} unread alerts`}
                  >
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                ) : null}
              </span>
              <span
                className={`text-[11px] ${active ? "font-semibold" : "font-medium"}`}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
