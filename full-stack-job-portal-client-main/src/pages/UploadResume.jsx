import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageShell from "../components/shared/PageShell";
import Swal from "sweetalert2";

const UploadResume = () => {
  const [fileName, setFileName] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    Swal.fire({
      icon: "success",
      title: "Resume ready",
      text: fileName
        ? `${fileName} saved to your demo profile path. Complete your profile next.`
        : "Add a resume link from your dashboard profile for applications.",
    });
  };

  return (
    <PageShell
      title="Upload Resume"
      subtitle="Keep a current resume on your profile so you can apply to roles in one click."
      heroImage="https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=1600&q=80"
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <form
          onSubmit={onSubmit}
          className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200"
        >
          <h2 className="text-lg font-semibold text-slate-900">
            Upload a PDF or DOC
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Demo upload — file stays in the browser. For production, store a
            resume URL on your profile.
          </p>
          <label className="mt-6 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center hover:border-[#247BF7]">
            <span className="text-sm font-medium text-slate-700">
              {fileName || "Click to choose a file"}
            </span>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              className="hidden"
              onChange={(e) =>
                setFileName(e.target.files?.[0]?.name || "")
              }
            />
          </label>
          <button
            type="submit"
            className="mt-6 w-full rounded-lg bg-[#247BF7] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Save resume
          </button>
          <Link
            to="/dashboard"
            className="mt-3 block text-center text-sm font-medium text-[#247BF7]"
          >
            Go to profile settings
          </Link>
        </form>
        <img
          src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80"
          alt="Resume workspace"
          className="h-72 w-full rounded-2xl object-cover shadow-lg lg:h-auto"
        />
      </div>
    </PageShell>
  );
};

export default UploadResume;
