import React from "react";

function HomePage({ onGoToCount, onGoToTotals }) {
  return (
    <div className="page">
      <h1 className="title">DOT Assistant</h1>
      <p className="subtitle">
        Track CVVs and Step Vans by launchpad, then review totals for the day.
      </p>

      <button className="primaryButton" onClick={onGoToCount}>
        Start New Count
      </button>

      <button className="secondaryButton" onClick={onGoToTotals}>
        View Saved Totals
      </button>
    </div>
  );
}

export default HomePage;
