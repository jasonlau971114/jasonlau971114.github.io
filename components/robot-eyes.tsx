"use client";

import { useEffect, useRef } from "react";

export function RobotEyes() {
  const overlay = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const eyes = Array.from(overlay.current?.querySelectorAll<SVGGElement>(".robot-eye-blink") ?? []);
    if (!eyes?.length) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let nextBlink: number;
    let blinkAnimations: Animation[] = [];

    function scheduleBlink() {
      window.clearTimeout(nextBlink);
      if (motion.matches || document.hidden) return;

      nextBlink = window.setTimeout(() => {
        blinkAnimations = eyes.map(eye => eye.animate([
          { transform: "scaleY(1)", easing: "ease-in" },
          { transform: "scaleY(.09)", offset: .42 },
          { transform: "scaleY(.09)", offset: .54, easing: "ease-out" },
          { transform: "scaleY(1)" },
        ], 210));
        scheduleBlink();
      }, 4000 + Math.random() * 3000);
    }

    function resetBlink() {
      blinkAnimations.forEach(animation => animation.cancel());
      scheduleBlink();
    }

    scheduleBlink();
    motion.addEventListener("change", resetBlink);
    document.addEventListener("visibilitychange", resetBlink);

    return () => {
      window.clearTimeout(nextBlink);
      blinkAnimations.forEach(animation => animation.cancel());
      motion.removeEventListener("change", resetBlink);
      document.removeEventListener("visibilitychange", resetBlink);
    };
  }, []);

  return (
    <svg ref={overlay} className="robot-eyes" viewBox="0 0 750 432" aria-hidden="true">
      <defs>
        <path id="robot-eye-left" d="M120 184 C140 126 185 105 219 117 C261 131 284 176 267 224" style={{ strokeWidth: "var(--eye-stroke, 40)" }} />
        <path id="robot-eye-right" d="M505 260 C535 201 575 164 606 178 C634 192 640 220 618 261" style={{ strokeWidth: "var(--eye-stroke, 33)" }} />
        <filter id="robot-eye-visor-edge" x="-50%" y="-80%" width="200%" height="260%">
          <feGaussianBlur stdDeviation="15" />
        </filter>
        <filter id="robot-eye-halo" x="-50%" y="-80%" width="200%" height="260%">
          <feGaussianBlur stdDeviation="13" />
        </filter>
        <linearGradient id="robot-eye-color" x2="0" y2="1">
          <stop stopColor="#42f4ff" />
          <stop offset="1" stopColor="#00d0f2" />
        </linearGradient>
      </defs>
      <g fill="none" strokeLinecap="round">
        <g className="robot-eye-visor" stroke="#041723" filter="url(#robot-eye-visor-edge)">
          <use href="#robot-eye-left" />
          <use href="#robot-eye-right" />
        </g>
        <g className="robot-eye-wake">
          <g className="robot-eye-look">
            <g className="robot-eye-blink">
              <use href="#robot-eye-left" className="robot-eye-halo" />
              <use href="#robot-eye-left" className="robot-eye-light" />
            </g>
            <g className="robot-eye-blink">
              <use href="#robot-eye-right" className="robot-eye-halo" />
              <use href="#robot-eye-right" className="robot-eye-light" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
