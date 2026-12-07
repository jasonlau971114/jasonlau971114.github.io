"use client";

import type { PointerEvent, ReactNode } from "react";

export function HeroVisualMotion({ children }: { children: ReactNode }) {
  function followPointer(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    const stage = event.currentTarget;
    const { left, top, width, height } = stage.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, (event.clientX - left) / width * 2 - 1));
    const y = Math.max(-1, Math.min(1, (event.clientY - top) / height * 2 - 1));

    stage.style.setProperty("--hero-tilt-x", `${-y * 2}deg`);
    stage.style.setProperty("--hero-tilt-y", `${x * 2.5}deg`);
    stage.style.setProperty("--hero-parallax-x", `${x * 3}px`);
    stage.style.setProperty("--hero-parallax-y", `${y * 2}px`);
  }

  function resetPointer(event: PointerEvent<HTMLDivElement>) {
    const { style } = event.currentTarget;
    style.removeProperty("--hero-tilt-x");
    style.removeProperty("--hero-tilt-y");
    style.removeProperty("--hero-parallax-x");
    style.removeProperty("--hero-parallax-y");
  }

  return (
    <div className="home-hero-visual" onPointerMove={followPointer} onPointerLeave={resetPointer} onPointerCancel={resetPointer}>
      <div className="hero-visual-reveal">
        <div className="hero-visual-float">
          <div className="hero-visual-card">{children}</div>
        </div>
      </div>
    </div>
  );
}
