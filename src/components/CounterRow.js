import React from "react";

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

export default CounterRow;
