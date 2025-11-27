import React from "react";
import CounterRow from "./CounterRow";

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

export default CountSection;
