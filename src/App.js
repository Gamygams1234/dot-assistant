import React, { useState, useEffect } from "react";
import "./App.css";

const STORAGE_KEY = "dotAssistantRecords";

const defaultCounts = () => ({
  launchpad1: { cvv: 0, stepvan: 0 },
  launchpad2: { cvv: 0, stepvan: 0 },
});

function App() {
  const [page, setPage] = useState("home"); // "home" | "count" | "totals"
  const [records, setRecords] = useState([]);
  const [counts, setCounts] = useState(defaultCounts);

  // Load saved records on first render
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setRecords(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved records", e);
      }
    }
  }, []);

  const saveRecords = (nextRecords) => {
    setRecords(nextRecords);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextRecords));
  };

  const handleChangeCount = (padKey, typeKey, delta) => {
    setCounts((prev) => {
      const nextValue = Math.max(0, prev[padKey][typeKey] + delta);
      return {
        ...prev,
        [padKey]: { ...prev[padKey], [typeKey]: nextValue },
      };
    });
  };

  const handleSubmitCounts = () => {
    const now = new Date();

    const newRecord = {
      id: now.getTime(),
      timestamp: now.toISOString(),
      launchpad1: { ...counts.launchpad1 },
      launchpad2: { ...counts.launchpad2 },
    };

    const nextRecords = [newRecord, ...records];
    saveRecords(nextRecords);

    // Reset counters for next round
    setCounts(defaultCounts());
    setPage("totals");
  };

  const handleDeleteRecord = (id) => {
    const nextRecords = records.filter((r) => r.id !== id);
    saveRecords(nextRecords);
  };

  const handleClearAll = () => {
    if (!window.confirm("Clear ALL saved counts?")) return;
    saveRecords([]);
  };

  const handleExport = () => {
    if (records.length === 0) {
      alert("No data to export yet.");
      return;
    }

    // Simple CSV export
    const header = "Timestamp,Launchpad,Type,Count\n";
    let rows = "";

    records.forEach((r) => {
      const ts = new Date(r.timestamp).toLocaleString();
      rows += `${ts},Launchpad 1,CVV,${r.launchpad1.cvv}\n`;
      rows += `${ts},Launchpad 1,Step Vans,${r.launchpad1.stepvan}\n`;
      rows += `${ts},Launchpad 2,CVV,${r.launchpad2.cvv}\n`;
      rows += `${ts},Launchpad 2,Step Vans,${r.launchpad2.stepvan}\n`;
    });

    const csv = header + rows;
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "dot-counts.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="App">
      {page === "home" && (
        <HomePage
          onGoToCount={() => setPage("count")}
          onGoToTotals={() => setPage("totals")}
        />
      )}

      {page === "count" && (
        <CountPage
          counts={counts}
          onChangeCount={handleChangeCount}
          onSubmit={handleSubmitCounts}
          onBack={() => setPage("home")}
        />
      )}

      {page === "totals" && (
        <TotalsPage
          records={records}
          onDelete={handleDeleteRecord}
          onClearAll={handleClearAll}
          onExport={handleExport}
          onBack={() => setPage("home")}
        />
      )}
    </div>
  );
}

/* ---------- Home ---------- */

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

/* ---------- Count Page ---------- */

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

function CountSection({ label, data, onChange }) {
  return (
    <section className="card">
      <h3>{label}</h3>

      <CounterRow
        label="CVV"
        value={data.cvv}
        onMinus={() => onChange("cvv", -1)}
        onPlus={() => onChange("cvv", +1)}
      />

      <CounterRow
        label="Step Van"
        value={data.stepvan}
        onMinus={() => onChange("stepvan", -1)}
        onPlus={() => onChange("stepvan", +1)}
      />
    </section>
  );
}

function CounterRow({ label, value, onMinus, onPlus }) {
  return (
    <div className="counterRow">
      <span className="counterLabel">{label}</span>
      <div className="counterControls">
        <button className="circleButton" onClick={onMinus}>
          −
        </button>
        <span className="counterValue">{value}</span>
        <button className="circleButton" onClick={onPlus}>
          +
        </button>
      </div>
    </div>
  );
}

/* ---------- Totals Page ---------- */

function TotalsPage({ records, onDelete, onClearAll, onExport, onBack }) {
  return (
    <div className="page">
      <header className="pageHeader">
        <button className="backButton" onClick={onBack}>
          ⟵ Home
        </button>
        <h2>Daily Totals</h2>
      </header>

      {records.length === 0 ? (
        <p className="emptyText">No counts saved yet.</p>
      ) : (
        <ul className="recordList">
          {records.map((r) => (
            <li key={r.id} className="recordItem">
              <div className="recordMain">
                <div className="recordTimestamp">
                  {new Date(r.timestamp).toLocaleString()}
                </div>

                <div className="recordRow">
                  <strong>Launchpad 1:</strong>{" "}
                  CVV {r.launchpad1.cvv} • Step Van {r.launchpad1.stepvan}
                </div>
                <div className="recordRow">
                  <strong>Launchpad 2:</strong>{" "}
                  CVV {r.launchpad2.cvv} • Step Van {r.launchpad2.stepvan}
                </div>
              </div>

              <button
                className="deleteButton"
                onClick={() => onDelete(r.id)}
                title="Delete this row"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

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

export default App;
