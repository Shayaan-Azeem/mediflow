import { reminderNotifications } from "@/lib/notifications";

const statusStyles = {
  "due-now": "bg-red-50 text-red-700 border-red-200",
  upcoming: "bg-amber-50 text-amber-700 border-amber-200",
  missed: "bg-rose-50 text-rose-700 border-rose-200",
  logged: "bg-emerald-50 text-emerald-700 border-emerald-200",
} as const;

const statusLabel = {
  "due-now": "Due now",
  upcoming: "Upcoming",
  missed: "Missed",
  logged: "Logged",
} as const;

export default function NotificationsPage() {
  const grouped = reminderNotifications.reduce(
    (acc, notification) => {
      if (!acc[notification.dayLabel]) {
        acc[notification.dayLabel] = [];
      }
      acc[notification.dayLabel].push(notification);
      return acc;
    },
    {} as Record<"Today" | "Yesterday" | "Earlier", typeof reminderNotifications>,
  );

  const dueNowCount = reminderNotifications.filter(
    (notification) => notification.status === "due-now",
  ).length;
  const missedCount = reminderNotifications.filter(
    (notification) => notification.status === "missed",
  ).length;
  const unreadCount = reminderNotifications.filter(
    (notification) => !notification.read,
  ).length;

  const dayOrder: Array<"Today" | "Yesterday" | "Earlier"> = [
    "Today",
    "Yesterday",
    "Earlier",
  ];

  return (
    <div className="pb-28">
      <main className="mx-auto max-w-[390px] px-5 pt-7">
        <p className="text-[13px] font-semibold text-slate-700">
          Notifications
        </p>
        <h1 className="mt-1 text-[32px] font-semibold tracking-[-0.01em] text-slate-900">
          Alert history
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
          Review every reminder, even when push alerts are turned off.
        </p>

        <section className="mt-5 grid grid-cols-3 gap-2.5">
          <article className="rounded-2xl border border-red-200/70 bg-red-50/80 px-3 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-red-700">
              Due now
            </p>
            <p className="mt-1 text-xl font-bold text-red-700">{dueNowCount}</p>
          </article>
          <article className="rounded-2xl border border-rose-200/70 bg-rose-50/80 px-3 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-rose-700">
              Missed
            </p>
            <p className="mt-1 text-xl font-bold text-rose-700">{missedCount}</p>
          </article>
          <article className="rounded-2xl border border-amber-200/70 bg-amber-50/80 px-3 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
              Unread
            </p>
            <p className="mt-1 text-xl font-bold text-amber-700">{unreadCount}</p>
          </article>
        </section>

        <div className="mt-6 space-y-4">
          {dayOrder.map((dayLabel) => {
            const dayItems = grouped[dayLabel] ?? [];
            if (dayItems.length === 0) {
              return null;
            }

            return (
              <section key={dayLabel}>
                <h2 className="mb-2 text-sm font-semibold text-slate-800">
                  {dayLabel}
                </h2>
                <ul className="space-y-2">
                  {dayItems.map((item) => (
                    <li
                      key={item.id}
                      className={`rounded-2xl border bg-[var(--surface)] px-3.5 py-3 shadow-[var(--card-shadow)] backdrop-blur-sm transition ${
                        item.read
                          ? "border-[var(--hairline)]"
                          : "border-amber-200 ring-1 ring-amber-100"
                      }`}
                    >
                      <div className="mb-1.5 flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-900">
                          {item.title}
                        </p>
                        <span
                          className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${statusStyles[item.status]}`}
                        >
                          {statusLabel[item.status]}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {item.message}
                      </p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-500">
                          {item.timeLabel}
                        </span>
                        {!item.read ? (
                          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-700">
                            New
                          </span>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
}
