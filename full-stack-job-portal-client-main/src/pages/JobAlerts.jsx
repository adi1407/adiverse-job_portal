import React, { useState } from "react";
import PageShell from "../components/shared/PageShell";
import Swal from "sweetalert2";

const JobAlerts = () => {
  const [email, setEmail] = useState("");
  const [keywords, setKeywords] = useState("frontend, react");
  const [frequency, setFrequency] = useState("Weekly");

  const onSubmit = (e) => {
    e.preventDefault();
    Swal.fire({
      icon: "success",
      title: "Alert created",
      text: `Demo alert set for “${keywords}” (${frequency}) to ${email}.`,
    });
  };

  return (
    <PageShell
      title="Job Alerts"
      subtitle="Get notified when new roles match your skills, location, or preferred job type."
      heroImage="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80"
    >
      <form
        onSubmit={onSubmit}
        className="mx-auto max-w-xl space-y-4 rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200"
      >
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Keywords
          </label>
          <input
            required
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Frequency
          </label>
          <select
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2"
          >
            <option>Daily</option>
            <option>Weekly</option>
            <option>Instant</option>
          </select>
        </div>
        <button
          type="submit"
          className="w-full rounded-lg bg-[#247BF7] px-5 py-2.5 text-sm font-semibold text-white"
        >
          Create alert
        </button>
      </form>
    </PageShell>
  );
};

export default JobAlerts;
