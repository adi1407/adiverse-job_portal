import React from "react";
import { Link } from "react-router-dom";
import PageShell from "../components/shared/PageShell";

const About = () => (
  <PageShell
    title="About Us"
    subtitle="AdiVerse helps job seekers and recruiters connect faster with curated roles, smart matching, and a clean hiring experience."
    heroImage="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80"
  >
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="space-y-4 text-slate-700 leading-7">
        <p>
          Founded with a simple idea — careers should feel intentional — AdiVerse
          brings employers and talent onto one trusted platform.
        </p>
        <p>
          From first search to final offer, we focus on clarity: better job
          discovery, transparent application status, and tools that save time for
          both sides of hiring.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>10,000+ roles across tech, finance, and operations</li>
          <li>Recruiter dashboards for posting and applicant review</li>
          <li>Secure profiles with resume-ready workflows</li>
        </ul>
      </div>
      <img
        src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80"
        alt="Team collaboration"
        className="h-72 w-full rounded-2xl object-cover shadow-lg md:h-full"
      />
    </div>
    <div className="mt-12 rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
      <h2 className="text-xl font-semibold text-slate-900">Our mission</h2>
      <p className="mt-3 text-slate-600 leading-7">
        Make meaningful work easier to find — and great people easier to hire —
        without the noise of outdated job boards.
      </p>
      <Link
        to="/all-jobs"
        className="mt-6 inline-flex rounded-lg bg-[#247BF7] px-5 py-2.5 text-sm font-semibold text-white"
      >
        Browse open roles
      </Link>
    </div>
  </PageShell>
);

export default About;
