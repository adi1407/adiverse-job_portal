import React from "react";
import { Link } from "react-router-dom";
import PageShell from "../components/shared/PageShell";

const faqs = [
  {
    q: "I can’t log in",
    a: "Use the demo credentials on the login page, or register a new Gmail account. Clear cookies if an old session conflicts.",
  },
  {
    q: "How do I apply to a job?",
    a: "Sign in as a user, open a job, and use Apply. Make sure your profile has a resume link.",
  },
  {
    q: "How do recruiters post jobs?",
    a: "Sign in with a recruiter account, then use Dashboard → Add Jobs.",
  },
  {
    q: "Who do I contact for billing or bugs?",
    a: "Email support@adiverse.example or use Contact & Support. Phone: +91 98765 43210.",
  },
];

const Support = () => (
  <PageShell
    title="Support"
    subtitle="Quick answers for common issues. Still stuck? Reach the contact team."
    heroImage="https://images.unsplash.com/photo-1596524430615-b46475ddff6e?auto=format&fit=crop&w=1600&q=80"
  >
    <div className="space-y-4">
      {faqs.map((item) => (
        <details
          key={item.q}
          className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 open:ring-[#247BF7]/40"
        >
          <summary className="cursor-pointer list-none font-semibold text-slate-900">
            {item.q}
          </summary>
          <p className="mt-3 text-sm leading-6 text-slate-600">{item.a}</p>
        </details>
      ))}
    </div>
    <Link
      to="/contact"
      className="mt-8 inline-flex rounded-lg bg-[#247BF7] px-5 py-2.5 text-sm font-semibold text-white"
    >
      Contact support
    </Link>
  </PageShell>
);

export default Support;
