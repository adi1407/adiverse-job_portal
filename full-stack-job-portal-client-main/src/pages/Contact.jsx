import React, { useState } from "react";
import PageShell from "../components/shared/PageShell";
import Swal from "sweetalert2";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: "General",
    message: "",
  });

  const onChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    Swal.fire({
      icon: "success",
      title: "Message sent",
      text: "Thanks! Our support team will reply within 1 business day. (Demo only)",
    });
    setForm({ name: "", email: "", topic: "General", message: "" });
  };

  return (
    <PageShell
      title="Contact & Support"
      subtitle="Questions about applications, recruiter accounts, or partnerships? We’re here to help."
      heroImage="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=1600&q=80"
    >
      <div className="grid gap-10 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h2 className="font-semibold text-slate-900">Reach us</h2>
            <p className="mt-3 text-sm text-slate-600">Phone: +91 98765 43210</p>
            <p className="mt-1 text-sm text-slate-600">
              Email: support@adiverse.example
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Hours: Mon–Fri, 9:00 AM – 6:00 PM IST
            </p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80"
            alt="Support desk"
            className="h-48 w-full rounded-2xl object-cover"
          />
        </div>
        <form
          onSubmit={onSubmit}
          className="space-y-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 lg:col-span-3"
        >
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Name
            </label>
            <input
              required
              name="name"
              value={form.name}
              onChange={onChange}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-[#247BF7]"
              placeholder="Alex Morgan"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              required
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-[#247BF7]"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Topic
            </label>
            <select
              name="topic"
              value={form.topic}
              onChange={onChange}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-[#247BF7]"
            >
              <option>General</option>
              <option>Account help</option>
              <option>Recruiter inquiry</option>
              <option>Partnership</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Message
            </label>
            <textarea
              required
              name="message"
              rows={5}
              value={form.message}
              onChange={onChange}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-[#247BF7]"
              placeholder="How can we help?"
            />
          </div>
          <button
            type="submit"
            className="rounded-lg bg-[#247BF7] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Send message
          </button>
        </form>
      </div>
    </PageShell>
  );
};

export default Contact;
