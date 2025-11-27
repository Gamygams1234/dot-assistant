import React, { useState, useEffect } from "react";
import "./App.css";

import HomePage from "./pages/HomePage";
import CountPage from "./pages/CountPage";
import TotalsPage from "./pages/TotalsPage";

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

    const header = "Timestamp,Launchpad,Type,Count\n";
    let rows = "";

    records.forEach((r) => {
      const ts = new Date(r.timestamp).toLocaleString();
      rows += `${ts},Launchpad 1,CVV,${r.launchpad1.cvv}\n`;
      rows += `${ts},Launchpad 1,Step Van,${r.launchpad1.stepvan}\n`;
      rows += `${ts},Launchpad 2,CVV,${r.launchpad2.cvv}\n`;
      rows += `${ts},Launchpad 2,Step Van,${r.launchpad2.stepvan}\n`;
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

export default App;
