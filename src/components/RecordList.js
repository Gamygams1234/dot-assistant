import React from "react";

function RecordList({ records, onDelete }) {
  if (!records || records.length === 0) {
    return <p className="emptyText">No counts saved yet.</p>;
  }

  return (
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
  );
}

export default RecordList;
