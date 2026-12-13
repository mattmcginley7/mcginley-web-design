"use client";
import { useEffect, useState } from "react";

export default function ThemeSwitch() {
  const [night, setNight] = useState(true);
  useEffect(() => {
    setNight(document.documentElement.dataset.theme !== "day");
  }, []);

  function toggle() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "day" ? "night" : "day";
    root.classList.add("switching");
    root.dataset.theme = theme;
    setNight(theme === "night");
    try { localStorage.setItem("mcg-theme", theme); } catch { /* Storage may be disabled. */ }
  }

  return <button type="button" className="mode" role="switch" aria-label="Night mode"
    aria-checked={night} title={night ? "Switch to daylight" : "Switch to night"} onClick={toggle}>
    <span className="glass" aria-hidden="true">
      <svg className="sun-icon" viewBox="0 0 32 32" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round">
        <circle cx="16" cy="16" r="6"/>
        {Array.from({length:8},(_,i)=><path key={i} transform={`rotate(${45*i} 16 16)`} d="M16 3v3"/>)}
      </svg>
      <svg className="moon-icon" viewBox="0 0 32 32">
        <path d="M18 5A11 11 0 1 0 27 18A8.8 8.8 0 0 1 18 5Z" fill="none" stroke="currentColor" strokeWidth="2"/>
      </svg>
      <span className="lens">
        <svg viewBox="0 0 32 32">
          <defs><mask id="eclipse"><rect width="32" height="32" fill="white"/>
            <circle className="shadow" cx="21" cy="11" r="10" fill="black"/></mask></defs>
          <g className="rays" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
            {Array.from({length:8},(_,i)=><path key={i} transform={`rotate(${45*i} 16 16)`} d="M16 2v3.5"/>)}
          </g>
          <circle className="disc" cx="16" cy="16" r="11" mask="url(#eclipse)" fill="currentColor"/>
          <circle className="halo" cx="16" cy="16" r="10" stroke="#ffe5a5" fill="none"/>
        </svg>
      </span>
    </span>
  </button>;
}
