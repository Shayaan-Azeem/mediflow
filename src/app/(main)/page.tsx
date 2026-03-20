"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ConfirmDoseButton } from "@/components/confirm-dose-button";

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

const takenToday = [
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
] as const;

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "short",
  day: "numeric",
});

export default function TodayPage() {
  const [selectedDate, setSelectedDate] = useState(new Date(2026, 2, 19));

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

        <div className="mb-2 flex items-center justify-between gap-3">
          <p className="text-[13px] font-semibold text-slate-700">
            Next dose
          </p>
          <span className="rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
            Due soon
          </span>
        </div>
        <h2 className="mb-3 text-[24px] font-semibold tracking-[-0.01em] text-slate-900">
          Up next in 35 min
        </h2>

        <article className="mb-7 rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-3.5 shadow-[var(--card-shadow)] backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <Link
              href="/medications/metformin"
              className="flex min-w-0 flex-1 items-center gap-3 rounded-lg p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/40"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--surface-strong)]">
                <Image
                  src="/round-pill.png"
                  alt="Metformin tablet"
                  width={52}
                  height={52}
                  className="object-contain"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-[17px] font-semibold text-slate-900">
                  Metformin 500mg
                </h3>
                <p className="text-sm text-slate-600">1:00 PM with lunch</p>
                <p className="mt-1 text-xs text-slate-500">
                  Take with food. Same time each day when possible.
                </p>
              </div>
            </Link>
            <ConfirmDoseButton
              medicationName="Metformin 500mg"
              doseDetail="1:00 PM with lunch"
            />
          </div>
        </article>

        <p className="mb-2.5 text-[13px] font-semibold text-slate-700">
          Logged today
        </p>
        <ul className="flex flex-col gap-2.5">
          {takenToday.map((item) => (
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
      </main>
    </div>
  );
}
