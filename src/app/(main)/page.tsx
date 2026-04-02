"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ConfirmDoseButton } from "@/components/confirm-dose-button";
import { countUnreadNotifications } from "@/lib/notifications";

function ChevronLeft({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function ChevronRight({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

type LoggedDose = {
  id: string;
  slug: string;
  label: string;
  image: string;
  imageAlt: string;
};

type NextDose = {
  slug: string;
  title: string;
  detail: string;
  instructions: string;
  etaLabel: string;
  badgeText: string;
};

type DayPlan = {
  nextDose: NextDose | null;
  logged: LoggedDose[];
  totalDoses: number;
};

const dayPlans: Record<string, DayPlan> = {
  "2026-03-18": {
    nextDose: {
      slug: "lisinopril",
      title: "Lisinopril 10mg",
      detail: "8:00 AM with water",
      instructions: "Take at the same time each day.",
      etaLabel: "Up next in 1 hr 15 min",
      badgeText: "Soon",
    },
    logged: [],
    totalDoses: 3,
  },
  "2026-03-19": {
    nextDose: {
      slug: "metformin",
      title: "Metformin 500mg",
      detail: "1:00 PM with lunch",
      instructions: "Take with food. Same time each day when possible.",
      etaLabel: "Up next in 35 min",
      badgeText: "Due soon",
    },
    logged: [
      {
        id: "lisinopril",
        slug: "lisinopril",
        label: "Lisinopril 10mg at 8:00 AM",
        image: "/round-pill.png",
        imageAlt: "Blood pressure medication tablet",
      },
      {
        id: "vitamin-d",
        slug: "vitamin-d",
        label: "Vitamin D at 9:30 AM",
        image: "/round-pill.png",
        imageAlt: "Vitamin D tablet",
      },
    ],
    totalDoses: 3,
  },
  "2026-03-20": {
    nextDose: {
      slug: "vitamin-d",
      title: "Vitamin D",
      detail: "9:30 AM after breakfast",
      instructions: "Take with food for better absorption.",
      etaLabel: "Up next in 2 hr",
      badgeText: "Planned",
    },
    logged: [
      {
        id: "morning-metformin",
        slug: "metformin",
        label: "Metformin 500mg at 7:30 AM",
        image: "/round-pill.png",
        imageAlt: "Metformin tablet",
      },
    ],
    totalDoses: 3,
  },
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "short",
  day: "numeric",
});

function getDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function TodayPage() {
  const [selectedDate, setSelectedDate] = useState(new Date(2026, 2, 19));
  const unreadAlerts = countUnreadNotifications();

  const formattedDate = useMemo(
    () => dateFormatter.format(selectedDate),
    [selectedDate],
  );

  function shiftDate(days: number) {
    setSelectedDate((previousDate) => {
      const nextDate = new Date(previousDate);
      nextDate.setDate(previousDate.getDate() + days);
      return nextDate;
    });
  }

  const dateKey = useMemo(() => getDateKey(selectedDate), [selectedDate]);
  const dayPlan = dayPlans[dateKey] ?? {
    nextDose: null,
    logged: [],
    totalDoses: 0,
  };
  const progressPercent =
    dayPlan.totalDoses > 0
      ? Math.round((dayPlan.logged.length / dayPlan.totalDoses) * 100)
      : 0;

  return (
    <div className="pb-28 text-slate-800">
      <main className="mx-auto max-w-[390px] px-5 pt-7">
        <div className="mb-1.5 flex items-center gap-2 text-[15px] text-slate-600">
          <button
            type="button"
            onClick={() => shiftDate(-1)}
            className="flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-black/5 hover:text-slate-700"
            aria-label="Previous day"
          >
            <ChevronLeft />
          </button>
          <span className="text-[17px] font-semibold text-slate-700">
            {formattedDate}
          </span>
          <button
            type="button"
            onClick={() => shiftDate(1)}
            className="flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-black/5 hover:text-slate-700"
            aria-label="Next day"
          >
            <ChevronRight />
          </button>
        </div>

        <h1 className="mb-6 text-[34px] font-semibold leading-[1.08] tracking-[-0.01em] text-slate-900">
          Good morning, Daniel
        </h1>

        <section className="mb-5 rounded-2xl border border-amber-200/80 bg-amber-50/75 p-3.5 shadow-[var(--card-shadow)] backdrop-blur-sm">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[13px] font-semibold text-amber-800">
                Reminder center
              </p>
              <p className="mt-1 text-sm text-amber-700">
                {unreadAlerts > 0
                  ? `${unreadAlerts} alerts need attention. Open Alerts for full reminder history.`
                  : "All alerts are reviewed. Your reminder history is available in Alerts."}
              </p>
            </div>
            <Link
              href="/notifications"
              className="shrink-0 rounded-full border border-amber-300 bg-white/80 px-3 py-1.5 text-xs font-semibold text-amber-800 transition hover:bg-white"
            >
              View alerts
            </Link>
          </div>
        </section>

        <section className="mb-5 rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-3.5 shadow-[var(--card-shadow)] backdrop-blur-sm">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[13px] font-semibold text-slate-700">Daily progress</p>
            <p className="text-sm font-semibold text-[var(--accent)]">
              {dayPlan.logged.length}/{dayPlan.totalDoses || 0}
            </p>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-amber-100/70">
            <div
              className="h-full rounded-full bg-[var(--accent)] transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </section>

        <div className="mb-2 flex items-center justify-between gap-3">
          <p className="text-[13px] font-semibold text-slate-700">
            Next dose
          </p>
          <span className="rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
            {dayPlan.nextDose?.badgeText ?? "No dose"}
          </span>
        </div>
        <h2 className="mb-3 text-[24px] font-semibold tracking-[-0.01em] text-slate-900">
          {dayPlan.nextDose?.etaLabel ?? "No dose scheduled"}
        </h2>

        {dayPlan.nextDose ? (
          <article className="mb-7 rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-3.5 shadow-[var(--card-shadow)] backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <Link
                href={`/medications/${dayPlan.nextDose.slug}`}
                className="flex min-w-0 flex-1 items-center gap-3 rounded-lg p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/40"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--surface-strong)]">
                  <Image
                    src="/round-pill.png"
                    alt={`${dayPlan.nextDose.title} tablet`}
                    width={52}
                    height={52}
                    className="object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[17px] font-semibold text-slate-900">
                    {dayPlan.nextDose.title}
                  </h3>
                  <p className="text-sm text-slate-600">{dayPlan.nextDose.detail}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {dayPlan.nextDose.instructions}
                  </p>
                </div>
              </Link>
              <ConfirmDoseButton
                medicationName={dayPlan.nextDose.title}
                doseDetail={dayPlan.nextDose.detail}
              />
            </div>
          </article>
        ) : (
          <article className="mb-7 rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-4 shadow-[var(--card-shadow)] backdrop-blur-sm">
            <p className="text-sm text-slate-600">
              Nothing is scheduled for this date.
            </p>
          </article>
        )}

        <p className="mb-2.5 text-[13px] font-semibold text-slate-700">
          Logged today
        </p>
        {dayPlan.logged.length === 0 ? (
          <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] px-4 py-3 text-sm text-slate-500 shadow-[var(--card-shadow)] backdrop-blur-sm">
            No doses logged yet.
          </div>
        ) : (
          <ul className="flex flex-col gap-2.5">
            {dayPlan.logged.map((item) => (
              <li
                key={item.id}
                className="flex items-center gap-3 rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] px-3.5 py-3 shadow-[var(--card-shadow)] backdrop-blur-sm"
              >
                <Link
                  href={`/medications/${item.slug}`}
                  className="flex min-w-0 flex-1 items-center gap-3 rounded-lg p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/40"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--surface-strong)]">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      width={44}
                      height={44}
                      className="object-contain"
                    />
                  </div>
                  <p className="min-w-0 flex-1 text-sm font-medium text-slate-600">
                    {item.label}
                  </p>
                </Link>
                <span className="shrink-0 text-sm font-semibold text-[var(--accent)]">
                  Taken
                </span>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
