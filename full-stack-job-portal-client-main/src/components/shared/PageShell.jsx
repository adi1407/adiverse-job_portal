import React from "react";
import Navbar from "./Navbar";

const PageShell = ({ title, subtitle, children, heroImage }) => {
  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Navbar />
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#247BF7] text-white">
        {heroImage ? (
          <img
            src={heroImage}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
        ) : null}
        <div className="relative mx-auto max-w-6xl px-6 py-16 md:py-20">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-100">
            AdiVerse
          </p>
          <h1 className="max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-4 max-w-2xl text-base text-blue-50/90 md:text-lg">
              {subtitle}
            </p>
          ) : null}
        </div>
      </section>
      <main className="mx-auto max-w-6xl px-6 py-12 md:py-16">{children}</main>
    </div>
  );
};

export default PageShell;
