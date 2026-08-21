import React from "react";
import { Link } from "react-router-dom";
import PageShell from "../components/shared/PageShell";

const services = [
  {
    title: "Job discovery",
    desc: "Search and filter roles by skill, location, type, and company.",
  },
  {
    title: "One-click apply",
    desc: "Apply with your profile and resume link — track status later.",
  },
  {
    title: "Recruiter workspace",
    desc: "Post jobs, manage listings, and review applicants in one place.",
  },
  {
    title: "Admin insights",
    desc: "Platform stats and user role management for operators.",
  },
];

const Services = () => (
  <PageShell
    title="Our Services"
    subtitle="Everything you need to hire or get hired — built into one job portal."
    heroImage="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80"
  >
    <div className="grid gap-5 md:grid-cols-2">
      {services.map((s) => (
        <div
          key={s.title}
          className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200"
        >
          <h2 className="text-lg font-semibold text-slate-900">{s.title}</h2>
          <p className="mt-2 text-slate-600 leading-7">{s.desc}</p>
        </div>
      ))}
    </div>
    <div className="mt-10 flex flex-wrap gap-3">
      <Link
        to="/all-jobs"
        className="rounded-lg bg-[#247BF7] px-5 py-2.5 text-sm font-semibold text-white"
      >
        Find jobs
      </Link>
      <Link
        to="/register"
        className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700"
      >
        Create account
      </Link>
    </div>
  </PageShell>
);

export default Services;
