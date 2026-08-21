import React from "react";
import PageShell from "../components/shared/PageShell";

const Privacy = () => (
  <PageShell
    title="Privacy Policy"
    subtitle="How AdiVerse collects, uses, and protects your information. (Demo policy for portfolio use.)"
  >
    <div className="prose prose-slate max-w-none space-y-8 rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
      <section>
        <h2 className="text-xl font-semibold text-slate-900">1. Information we collect</h2>
        <p className="mt-3 text-slate-600 leading-7">
          Account details (name, email), profile fields (location, resume link),
          job applications, and basic usage data needed to operate the platform.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-semibold text-slate-900">2. How we use data</h2>
        <p className="mt-3 text-slate-600 leading-7">
          To authenticate users, show relevant jobs, enable recruiters to review
          applicants, improve product reliability, and send optional alerts you
          choose to enable.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-semibold text-slate-900">3. Sharing</h2>
        <p className="mt-3 text-slate-600 leading-7">
          We do not sell personal data. Application details are shared only with
          recruiters for roles you apply to. Infrastructure providers (hosting,
          database) process data under contractual safeguards.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-semibold text-slate-900">4. Cookies & sessions</h2>
        <p className="mt-3 text-slate-600 leading-7">
          We use secure HTTP-only cookies for login sessions. You can log out at
          any time to clear the session cookie.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-semibold text-slate-900">5. Contact</h2>
        <p className="mt-3 text-slate-600 leading-7">
          Privacy questions: privacy@adiverse.example · +91 98765 43210
        </p>
      </section>
      <p className="text-sm text-slate-400">Last updated: August 2026</p>
    </div>
  </PageShell>
);

export default Privacy;
