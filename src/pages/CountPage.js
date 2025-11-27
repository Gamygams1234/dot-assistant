import React from "react";
import CountSection from "../components/CountSection";

function CountPage({ counts, onChangeCount, onSubmit, onBack }) {
  return (
    <div className="page">
      <header className="pageHeader">
        <button className="backButton" onClick={onBack}>
          ⟵ Home
        </button>
        <h2>Count Vehicles</h2>
      </header>

      <CountSection
        label="Launchpad 1"
        data={counts.launchpad1}
        onChange={(type, delta) => onChangeCount("launchpad1", type, delta)}
      />

      <CountSection
        label="Launchpad 2"
        data={counts.launchpad2}
        onChange={(type, delta) => onChangeCount("launchpad2", type, delta)}
      />

      <button className="primaryButton fullWidth" onClick={onSubmit}>
        Submit Count
      </button>
    </div>
  );
}

export default CountPage;
