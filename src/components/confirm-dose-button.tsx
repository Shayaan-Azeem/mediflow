"use client";

import { useState } from "react";

type DoseStatus = "taken" | "missed" | "not_taken";

type ConfirmDoseButtonProps = {
  medicationName: string;
  doseDetail: string;
  onConfirmed?: () => void;
};

function CheckIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

const reasonOptions: Record<DoseStatus, string[]> = {
  taken: [
    "On time",
    "Late but taken",
    "Taken with food",
    "Taken after reminder",
  ],
  missed: [
    "Forgot",
    "Busy schedule",
    "Away from medication",
    "Reminder was missed",
  ],
  not_taken: [
    "Side effects",
    "Felt unwell",
    "Doctor advised hold",
    "Waiting to confirm",
  ],
};

export function ConfirmDoseButton({
  medicationName,
  doseDetail,
  onConfirmed,
}: ConfirmDoseButtonProps) {
  const [open, setOpen] = useState(false);
  const [logged, setLogged] = useState(false);
  const [status, setStatus] = useState<DoseStatus>("taken");
  const [reason, setReason] = useState(reasonOptions.taken[0]);
  const [notes, setNotes] = useState("");

  function handleStatusChange(nextStatus: DoseStatus) {
    setStatus(nextStatus);
    setReason(reasonOptions[nextStatus][0]);
  }

  function handleSave() {
    setLogged(true);
    setOpen(false);
    onConfirmed?.();
  }

  const statusChipText =
    status === "taken" ? "Logged" : status === "missed" ? "Missed" : "Not taken";
  const statusChipClass =
    status === "taken"
      ? "bg-[var(--accent-soft)] text-[var(--accent)]"
      : "bg-[#fee2e2] text-[#b91c1c]";

  if (logged) {
    return (
      <span
        className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold ${statusChipClass}`}
      >
        {statusChipText}
      </span>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-white shadow-sm transition hover:bg-[var(--accent-hover)] active:scale-[0.98]"
        aria-label="Log dose"
      >
        <CheckIcon />
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/25 p-0"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-dose-title"
          aria-describedby="confirm-dose-desc"
        >
          <div className="w-full max-w-[420px] rounded-t-[28px] bg-white p-5 shadow-[0_-12px_30px_rgba(15,23,42,0.18)]">
            <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-slate-300" />
            <h2
              id="confirm-dose-title"
              className="text-[22px] font-semibold tracking-[-0.01em] text-slate-900"
            >
              Log this dose
            </h2>
            <p id="confirm-dose-desc" className="mt-2 text-sm text-slate-600">
              Update{" "}
              <span className="font-semibold text-slate-800">{medicationName}</span>
              {" for "}
              {doseDetail}.
            </p>

            <div className="mt-4 grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleStatusChange("taken")}
                className={`rounded-full px-3 py-2.5 text-[13px] font-semibold transition ${
                  status === "taken"
                    ? "bg-[var(--accent)] text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                Took it
              </button>
              <button
                type="button"
                onClick={() => handleStatusChange("missed")}
                className={`rounded-full px-3 py-2.5 text-[13px] font-semibold transition ${
                  status === "missed"
                    ? "bg-[#b91c1c] text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                Missed it
              </button>
              <button
                type="button"
                onClick={() => handleStatusChange("not_taken")}
                className={`rounded-full px-3 py-2.5 text-[13px] font-semibold transition ${
                  status === "not_taken"
                    ? "bg-[#b91c1c] text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                Did not take
              </button>
            </div>

            <label className="mt-4 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Reason
              <select
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 outline-none ring-0 transition focus:border-slate-400"
              >
                {reasonOptions[status].map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="mt-3 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Notes
              <textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                rows={3}
                placeholder="Add details"
                className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none ring-0 transition placeholder:text-slate-400 focus:border-slate-400"
              />
            </label>

            <div className="mt-5 flex flex-col gap-2 sm:flex-row-reverse sm:justify-end">
              <button
                type="button"
                onClick={handleSave}
                className="rounded-full bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)]"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
