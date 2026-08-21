import React from "react";
import PageShell from "../components/shared/PageShell";

const tips = [
  {
    title: "Tailor every application",
    body: "Mirror the job’s must-have skills in your summary and resume bullets.",
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Show impact, not tasks",
    body: "Use numbers: “reduced load time 35%” beats “worked on performance.”",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Prepare stories",
    body: "Practice STAR answers for teamwork, conflict, and delivery under pressure.",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Network with intent",
    body: "A short, specific note to hiring managers outperforms mass applications.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80",
  },
];

const CareerAdvice = () => (
  <PageShell
    title="Career Advice"
    subtitle="Practical guidance to improve your profile, interviews, and offer outcomes."
    heroImage="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80"
  >
    <div className="grid gap-6 sm:grid-cols-2">
      {tips.map((tip) => (
        <article
          key={tip.title}
          className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200"
        >
          <img
            src={tip.image}
            alt={tip.title}
            className="h-40 w-full object-cover"
          />
          <div className="p-5">
            <h2 className="text-lg font-semibold text-slate-900">{tip.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{tip.body}</p>
          </div>
        </article>
      ))}
    </div>
  </PageShell>
);

export default CareerAdvice;
