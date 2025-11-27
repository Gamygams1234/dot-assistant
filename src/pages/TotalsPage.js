import React from "react";
import RecordList from "../components/RecordList";

function TotalsPage({ records, onDelete, onClearAll, onExport, onBack }) {
  return (
    <div className="page">
      <header className="pageHeader">
        <button className="backButton" onClick={onBack}>
          ⟵ Home
        </button>
        <h2>Daily Totals</h2>
      </header>

      <RecordList records={records} onDelete={onDelete} />

      <div className="totalsButtons">
        <button className="secondaryButton" onClick={onClearAll}>
          Reset / Clear All
        </button>
        <button className="primaryButton" onClick={onExport}>
          Export CSV
        </button>
      </div>
    </div>
  );
}

export default TotalsPage;
