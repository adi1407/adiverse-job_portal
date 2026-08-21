import React from "react";
import { Link } from "react-router-dom";
import PageShell from "../components/shared/PageShell";

const stories = [
  {
    name: "Jordan Lee",
    role: "Frontend Engineer at NovaTech",
    quote:
      "I found three strong matches in a week and accepted an offer that fit my stack and salary goals.",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&h=400&q=80",
  },
  {
    name: "Priya Sharma",
    role: "People Ops Lead at BrightHire",
    quote:
      "As a recruiter, AdiVerse cut our time-to-shortlist dramatically. Applicant views are clear and fast.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&h=400&q=80",
  },
  {
    name: "Sam Rivera",
    role: "Data Analyst at CloudPeak",
    quote:
      "Job alerts and filters helped me focus on remote data roles without endless scrolling.",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&h=400&q=80",
  },
];

const SuccessStories = () => (
  <PageShell
    title="Success History"
    subtitle="Real outcomes from candidates and hiring teams who use AdiVerse every day."
    heroImage="https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1600&q=80"
  >
    <div className="grid gap-6 md:grid-cols-3">
      {stories.map((s) => (
        <article
          key={s.name}
          className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200"
        >
          <img
            src={s.image}
            alt={s.name}
            className="mb-4 h-16 w-16 rounded-full object-cover"
          />
          <p className="text-slate-700 leading-7">&ldquo;{s.quote}&rdquo;</p>
          <h3 className="mt-4 font-semibold text-slate-900">{s.name}</h3>
          <p className="text-sm text-slate-500">{s.role}</p>
        </article>
      ))}
    </div>
    <div className="mt-10 text-center">
      <Link
        to="/register"
        className="inline-flex rounded-lg bg-[#247BF7] px-5 py-2.5 text-sm font-semibold text-white"
      >
        Start your story
      </Link>
    </div>
  </PageShell>
);

export default SuccessStories;
