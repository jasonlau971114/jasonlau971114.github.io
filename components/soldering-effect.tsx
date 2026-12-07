"use client";

import { useEffect, useState } from "react";

export function SolderingEffect() {
  const [burst, setBurst] = useState(0);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let nextBurst: number;

    function scheduleBurst(soon = false) {
      window.clearTimeout(nextBurst);
      if (motion.matches || document.hidden) return;

      nextBurst = window.setTimeout(() => {
        setBurst(previous => previous + 1);
        scheduleBurst();
      }, soon ? 450 + Math.random() * 350 : 950 + Math.random() * 1700);
    }

    const resume = () => scheduleBurst(true);
    resume();
    motion.addEventListener("change", resume);
    document.addEventListener("visibilitychange", resume);

    return () => {
      window.clearTimeout(nextBurst);
      motion.removeEventListener("change", resume);
      document.removeEventListener("visibilitychange", resume);
    };
  }, []);

  return (
    <svg className="soldering-effect" viewBox="0 0 128 82" aria-hidden="true">
      <defs>
        <radialGradient id="solder-heat">
          <stop stopColor="#eaffff" stopOpacity=".85" />
          <stop offset=".34" stopColor="#a4fbff" stopOpacity=".35" />
          <stop offset="1" stopColor="#5ae6ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="solder-tip-light" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ffce80" stopOpacity="0" />
          <stop offset=".72" stopColor="#ffde9c" stopOpacity=".32" />
          <stop offset="1" stopColor="#e9ffff" stopOpacity=".78" />
        </linearGradient>
      </defs>
      <g className="solder-tip-heat">
        <path d="M51 26 L64 43" fill="none" stroke="url(#solder-tip-light)" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="64" cy="43" rx="18" ry="13" fill="url(#solder-heat)" />
        <ellipse cx="64" cy="43" rx="3.6" ry="2" fill="#f4ffff" />
      </g>
      {burst > 0 && (
        <g key={burst}>
          <g className="solder-contact-flash">
            <ellipse cx="64" cy="43" rx="22" ry="10" fill="url(#solder-heat)" />
            <ellipse cx="64" cy="43" rx="5.5" ry="3" fill="#fff9dc" />
            <path d="M73 47 L80 49 M86 50 L93 49" stroke="#b8fcff" strokeWidth="1.8" strokeLinecap="round" />
          </g>
          <g fill="none" strokeLinecap="round">
            <path className="solder-spark solder-spark-warm" d="M62 41 L57 37" stroke="#ffe8a5" strokeWidth="3" />
            <path className="solder-spark solder-spark-cyan" d="M66 41 L70 35" stroke="#baffff" strokeWidth="3.4" />
            <path className="solder-spark solder-spark-white" d="M64 40 L65 32" stroke="#fff" strokeWidth="3" />
          </g>
        </g>
      )}
    </svg>
  );
}
