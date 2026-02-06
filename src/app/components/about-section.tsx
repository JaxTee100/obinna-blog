"use client";

import { useState } from "react";

type AboutItem = {
  title: string;
  summary: string;
  details: string;
};

const aboutItems: AboutItem[] = [
  {
    title: "Mission",
    summary:
      "Write practical reflections that help people build with integrity and momentum.",
    details:
      "Obinna documents the craft of building products with character. The mission is to translate hard-won lessons into usable frameworks, helping readers turn clarity into action and keep their work anchored to meaningful outcomes.",
  },
  {
    title: "Focus",
    summary: "Product clarity, habit systems, and faith-infused creativity.",
    details:
      "The focus centers on decision-making, thoughtful product writing, and the daily rhythms that keep teams healthy. Expect essays on creative discipline, leadership, and keeping attention on what matters most.",
  },
  {
    title: "Community",
    summary: "Readers who care about craft, character, and lasting impact.",
    details:
      "Obinna Writes is a growing circle of builders, designers, and founders who value intentional work. The community gathers around ideas, feedback loops, and shared practices that make growth sustainable.",
  },
];

export default function AboutSection() {
  const [active, setActive] = useState<AboutItem | null>(null);

  return (
    <section id="about" className="scroll-mt-24 border-t border-slate-200/70">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-bold text-slate-950">About</h2>
        <p className="mt-4 max-w-3xl text-lg text-slate-700">
          Obinna is a writer, product thinker, and builder who believes purposeful
          work starts with honest questions. This space explores leadership,
          creative focus, and the small rituals that compound into a meaningful
          life.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {aboutItems.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActive(item)}
              className="rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.summary}</p>
              <span className="mt-4 inline-flex text-sm font-semibold text-emerald-700">
                Learn more
              </span>
            </button>
          ))}
        </div>
      </div>

      {active ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 px-6 py-10">
          <div className="w-full max-w-3xl rounded-3xl bg-white p-8 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                  About
                </p>
                <h3 className="mt-2 text-2xl font-bold text-slate-950">
                  {active.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="rounded-full border border-slate-200 p-2 text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
                aria-label="Close modal"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="mt-4 text-base text-slate-700">{active.details}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setActive(null)}
                className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                Got it
              </button>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-400"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
