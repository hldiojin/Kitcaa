"use client";
import { useState } from "react";

// Self-contained accordion for the Tech & Spec route (reuses the .acc-* CSS).
export default function SpecAccordion({ items }) {
  const [open, setOpen] = useState(-1);
  return (
    <div id="accordion">
      {items.map(([n, t, body], i) => (
        <div className={`acc-item${open === i ? " open" : ""}`} key={n} data-od-id={`spec-${n}`}>
          <div className="acc-head" onClick={() => setOpen(open === i ? -1 : i)}>
            <span className="n">{n}</span>
            <span className="t">{t}</span>
            <span className="plus">+</span>
          </div>
          <div className="acc-body" style={{ maxHeight: open === i ? 240 : 0 }}>
            <p>{body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
