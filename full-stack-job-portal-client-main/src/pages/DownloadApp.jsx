import React from "react";
import PageShell from "../components/shared/PageShell";
import Swal from "sweetalert2";

const DownloadApp = () => {
  const notify = (store) =>
    Swal.fire({
      icon: "info",
      title: "Coming soon",
      text: `The AdiVerse ${store} app is on the roadmap. Use the web portal for now.`,
    });

  return (
    <PageShell
      title="Download App"
      subtitle="Take job search on the go. Mobile apps are launching soon — stay tuned."
      heroImage="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1600&q=80"
    >
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-slate-600 leading-7">
            Search roles, save alerts, and track applications from your phone.
            Until apps ship, the full experience is available on the web.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => notify("App Store")}
              className="rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
            >
              App Store
            </button>
            <button
              type="button"
              onClick={() => notify("Google Play")}
              className="rounded-lg bg-[#247BF7] px-5 py-3 text-sm font-semibold text-white"
            >
              Google Play
            </button>
          </div>
        </div>
        <img
          src="https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=900&q=80"
          alt="Mobile app preview"
          className="h-80 w-full rounded-2xl object-cover shadow-lg"
        />
      </div>
    </PageShell>
  );
};

export default DownloadApp;
