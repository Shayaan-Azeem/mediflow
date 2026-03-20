export default function HistoryPage() {
  const weeks = [
    {
      label: "This week",
      days: [
        { day: "Mon", rate: "100%", detail: "4/4 doses" },
        { day: "Tue", rate: "100%", detail: "4/4 doses" },
        { day: "Wed", rate: "75%", detail: "3/4 doses" },
      ],
    },
    {
      label: "Last week",
      days: [
        { day: "Avg", rate: "94%", detail: "Replaces lost paper logs" },
      ],
    },
  ];

  return (
    <div className="pb-28">
      <main className="mx-auto max-w-[390px] px-5 pt-7">
        <p className="text-[13px] font-semibold text-slate-700">
          History
        </p>
        <h1 className="mt-1 text-[32px] font-semibold tracking-[-0.01em] text-slate-900">
          Your record
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
          Clear log for each day.
        </p>

        <div className="mt-6 space-y-4">
          {weeks.map((block) => (
            <section key={block.label}>
              <h2 className="mb-2 text-sm font-semibold text-slate-800">
                {block.label}
              </h2>
              <ul className="space-y-2">
                {block.days.map((d) => (
                  <li
                    key={`${block.label}-${d.day}`}
                    className="flex items-center justify-between rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] px-3.5 py-3 shadow-[var(--card-shadow)] backdrop-blur-sm"
                  >
                    <span className="text-sm font-medium text-slate-700">
                      {d.day}
                    </span>
                    <div className="text-right">
                      <p className="text-sm font-bold text-[var(--accent)]">{d.rate}</p>
                      <p className="text-xs text-slate-500">{d.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
