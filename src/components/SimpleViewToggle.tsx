"use client";

import { useEffect, useState } from "react";

const KEY = "hw-simple";

/** Visible "simple view" switch: turns off the animated background, motion and 3D. */
export default function SimpleViewToggle() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    setOn(document.documentElement.dataset.simple === "true");
  }, []);

  const toggle = () => {
    const next = !on;
    setOn(next);
    document.documentElement.dataset.simple = next ? "true" : "false";
    try {
      localStorage.setItem(KEY, next ? "true" : "false");
    } catch {
      /* storage can be unavailable; the switch still works for this visit */
    }
  };

  return (
    <button type="button" className="chip" aria-pressed={on} onClick={toggle} title="Turn animation and effects off or on">
      <span className="only-desktop">SIMPLE VIEW: {on ? "ON" : "OFF"}</span>
      <span className="only-phone">SIMPLE: {on ? "ON" : "OFF"}</span>
    </button>
  );
}
