import React from "react";
import PageShell from "../components/shared/PageShell";
import Team from "../components/Home Page/Team";

const OurTeam = () => (
  <PageShell
    title="Know Our Team"
    subtitle="The people building AdiVerse — product, growth, and engineering leadership."
    heroImage="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1600&q=80"
  >
    <div className="-mx-6 -my-8 md:-mx-0">
      <Team />
    </div>
  </PageShell>
);

export default OurTeam;
