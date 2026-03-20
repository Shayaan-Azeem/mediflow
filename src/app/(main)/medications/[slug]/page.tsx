import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type MedicationInfo = {
  name: string;
  image: string;
  purpose: string;
  schedule: string;
  howToTake: string[];
  commonSideEffects: string[];
  seriousSideEffects: string[];
  missedDose: string;
  interactions: string[];
  notes: string[];
};

const MEDICATIONS: Record<string, MedicationInfo> = {
  metformin: {
    name: "Metformin 500mg",
    image: "/round-pill.png",
    purpose: "Helps lower blood sugar in type 2 diabetes.",
    schedule: "1:00 PM with lunch",
    howToTake: [
      "Take with food to lower stomach upset.",
      "Take at the same time each day.",
      "Swallow with water.",
    ],
    commonSideEffects: [
      "Nausea",
      "Upset stomach",
      "Loose stool",
      "Low appetite",
    ],
    seriousSideEffects: [
      "Severe vomiting",
      "Very weak feeling",
      "Trouble breathing",
      "Signs of low blood sugar",
    ],
    missedDose:
      "Take it when remembered if the next dose is not near. If near, skip and continue the usual plan.",
    interactions: [
      "Alcohol can raise risk of side effects.",
      "Tell your care team about kidney problems.",
      "Tell your care team about contrast scans.",
    ],
    notes: [
      "Check blood sugar as directed.",
      "Keep this medication list ready for clinic visits.",
    ],
  },
  lisinopril: {
    name: "Lisinopril 10mg",
    image: "/round-pill.png",
    purpose: "Helps lower blood pressure and protects heart and kidneys.",
    schedule: "8:00 AM daily",
    howToTake: [
      "Take once each day.",
      "Can be taken with or without food.",
      "Drink enough water during the day.",
    ],
    commonSideEffects: ["Dry cough", "Dizziness", "Headache", "Tired feeling"],
    seriousSideEffects: [
      "Face or tongue swelling",
      "Very low blood pressure",
      "Fainting",
      "Low urine output",
    ],
    missedDose:
      "Take it when remembered if it is the same day. If close to next dose, skip and continue normal schedule.",
    interactions: [
      "Use caution with potassium supplements.",
      "Tell your care team about kidney disease.",
      "Tell your care team before using new pain medicines.",
    ],
    notes: [
      "Check blood pressure often.",
      "Stand up slowly if you feel dizzy.",
    ],
  },
  "vitamin-d": {
    name: "Vitamin D",
    image: "/round-pill.png",
    purpose: "Supports bone health and helps maintain healthy vitamin D levels.",
    schedule: "9:30 AM daily",
    howToTake: [
      "Take with food for better absorption.",
      "Take at the same time each day.",
      "Use the dose listed by your care team.",
    ],
    commonSideEffects: ["Mild stomach upset", "Constipation"],
    seriousSideEffects: [
      "Vomiting",
      "Confusion",
      "Very frequent urination",
      "Strong thirst",
    ],
    missedDose:
      "Take it when remembered the same day. If the next dose is near, skip and continue your schedule.",
    interactions: [
      "Do not combine with high dose supplements unless advised.",
      "Tell your care team about all vitamins and minerals you use.",
    ],
    notes: [
      "Lab checks can confirm vitamin D level.",
      "Store in a cool dry place.",
    ],
  },
};

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-4 shadow-[var(--card-shadow)] backdrop-blur-sm">
      <h2 className="text-[17px] font-semibold text-slate-900">
        {title}
      </h2>
      <ul className="mt-2 space-y-1.5">
        {items.map((item) => (
          <li key={item} className="text-sm leading-relaxed text-slate-700">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function MedicationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const medication = MEDICATIONS[slug];

  if (!medication) {
    notFound();
  }

  return (
    <div className="pb-28 text-slate-800">
      <main className="mx-auto max-w-[390px] px-5 pt-6">
        <Link
          href="/"
          className="inline-flex rounded-full border border-[var(--hairline)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-[var(--card-shadow)] backdrop-blur-sm"
        >
          Back
        </Link>

        <article className="mt-4 rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-4 shadow-[var(--card-shadow)] backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-slate-50">
              <Image
                src={medication.image}
                alt={medication.name}
                width={44}
                height={44}
                className="object-contain"
              />
            </div>
            <div>
              <h1 className="text-[22px] font-semibold tracking-[-0.01em] text-slate-900">
                {medication.name}
              </h1>
              <p className="text-sm text-slate-600">{medication.schedule}</p>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            {medication.purpose}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            This page is for quick reference only. Follow your care team plan.
          </p>
        </article>

        <div className="mt-3 space-y-3">
          <Section title="How to take" items={medication.howToTake} />
          <Section title="Common side effects" items={medication.commonSideEffects} />
          <Section title="Serious side effects" items={medication.seriousSideEffects} />
          <section className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-4 shadow-[var(--card-shadow)] backdrop-blur-sm">
            <h2 className="text-[17px] font-semibold text-slate-900">
              Missed dose
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {medication.missedDose}
            </p>
          </section>
          <Section title="Interactions and cautions" items={medication.interactions} />
          <Section title="Notes" items={medication.notes} />
        </div>
      </main>
    </div>
  );
}
