export default function ProfilePage() {
  const habits = ["Cautious", "Organized", "Independent"] as const;
  const conditions = [
    "Type 2 diabetes",
    "Mild hypertension",
    "3 to 5 daily meds",
    "Tech comfortable",
  ] as const;
  const settings = [
    { label: "Dose reminders", detail: "On" },
    { label: "Large text mode", detail: "On" },
    { label: "Quiet hours", detail: "10 PM to 6 AM" },
    { label: "Share summary with clinician", detail: "Off" },
  ] as const;

  return (
    <div className="pb-28">
      <main className="mx-auto max-w-[390px] px-5 pt-7">
        <p className="text-[13px] font-semibold text-slate-700">
          Profile
        </p>
        <h1 className="mt-1 text-[32px] font-semibold tracking-[-0.01em] text-slate-900">
          Daniel Morales
        </h1>
        <p className="mt-1 text-sm text-slate-600">Health summary and settings</p>

        <section className="mt-5">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-700">
            Health context
          </h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {conditions.map((c) => (
              <span
                key={c}
                className="rounded-full bg-[var(--accent-muted)] px-3 py-1 text-xs font-medium text-[var(--accent)]"
              >
                {c}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-700">
            Care habits
          </h2>
          <ul className="mt-2.5 flex flex-wrap gap-2">
            {habits.map((t) => (
              <li
                key={t}
                className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-[var(--card-shadow)]"
              >
                {t}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-4 shadow-[var(--card-shadow)] backdrop-blur-sm">
          <h2 className="text-[17px] font-semibold text-slate-900">
            Settings
          </h2>
          <ul className="mt-3 space-y-2">
            {settings.map((item) => (
              <li
                key={item.label}
                className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2.5"
              >
                <span className="text-sm font-medium text-slate-700">{item.label}</span>
                <span className="text-sm font-semibold text-slate-900">{item.detail}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-4 rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-4 shadow-[var(--card-shadow)] backdrop-blur-sm">
          <h2 className="text-[17px] font-semibold text-slate-900">
            Privacy &amp; data
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            This demo keeps data local. Clear consent and data controls are key.
          </p>
        </section>

        <section className="mt-4 rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-4 shadow-[var(--card-shadow)] backdrop-blur-sm">
          <h2 className="text-[17px] font-semibold text-slate-900">
            Side effects &amp; notes
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Add quick notes after each dose for easy review.
          </p>
        </section>
      </main>
    </div>
  );
}
