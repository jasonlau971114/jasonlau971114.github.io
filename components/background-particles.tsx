"use client";

import { useEffect, useRef } from "react";

const particleCount = 58;

export function BackgroundParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const particles = Array.from({ length: particleCount }, (_, index) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 7;

      return {
        x: Math.random(),
        y: Math.random(),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 0.7 + Math.random() * 0.9,
        opacity: 0.15 + Math.random() * 0.25,
        color: index % 2 === 0 ? "#75e5ed" : "#82b9f5",
      };
    });

    let width = 1;
    let height = 1;
    let frame = 0;
    let lastTime = 0;
    let resolutionQuery: MediaQueryList | undefined;

    function draw(delta: number) {
      if (!context) return;

      const connectionDistance = Math.min(96, width * 0.18);
      const connectionDistanceSquared = connectionDistance ** 2;
      context.clearRect(0, 0, width, height);

      for (const particle of particles) {
        particle.x = (particle.x + particle.vx * delta / width + 1) % 1;
        particle.y = (particle.y + particle.vy * delta / height + 1) % 1;
      }

      context.strokeStyle = "#73cddd";
      context.lineWidth = 0.7;
      for (let i = 0; i < particles.length; i++) {
        const particle = particles[i];
        const x = particle.x * width;
        const y = particle.y * height;

        for (let j = i + 1; j < particles.length; j++) {
          if ((i + j) % 3 !== 0) continue;

          const nearby = particles[j];
          const dx = nearby.x * width - x;
          const dy = nearby.y * height - y;
          const distanceSquared = dx * dx + dy * dy;
          if (distanceSquared >= connectionDistanceSquared) continue;

          context.globalAlpha = 0.16 * (1 - Math.sqrt(distanceSquared) / connectionDistance);
          context.beginPath();
          context.moveTo(x, y);
          context.lineTo(x + dx, y + dy);
          context.stroke();
        }

        context.globalAlpha = particle.opacity;
        context.fillStyle = particle.color;
        context.beginPath();
        context.arc(x, y, particle.radius, 0, Math.PI * 2);
        context.fill();
      }
    }

    function resize() {
      if (!canvas || !context) return;

      const bounds = canvas.getBoundingClientRect();
      width = Math.max(bounds.width, 1);
      height = Math.max(bounds.height, 1);
      const pixelRatio = window.devicePixelRatio || 1;
      const pixelWidth = Math.round(width * pixelRatio);
      const pixelHeight = Math.round(height * pixelRatio);
      if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
      if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
      context.setTransform(pixelWidth / width, 0, 0, pixelHeight / height, 0, 0);
      draw(0);
    }

    function watchResolution() {
      resolutionQuery?.removeEventListener("change", watchResolution);
      resolutionQuery = window.matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`);
      resolutionQuery.addEventListener("change", watchResolution);
      resize();
    }

    function animate(time: number) {
      const elapsed = time - lastTime;
      if (!lastTime || elapsed >= 15) {
        draw(lastTime ? Math.min(elapsed / 1000, 0.05) : 0);
        lastTime = time;
      }
      frame = window.requestAnimationFrame(animate);
    }

    function updateAnimation() {
      window.cancelAnimationFrame(frame);
      lastTime = 0;
      if (!reducedMotion.matches && !document.hidden) {
        frame = window.requestAnimationFrame(animate);
      }
    }

    watchResolution();
    updateAnimation();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    reducedMotion.addEventListener("change", updateAnimation);
    document.addEventListener("visibilitychange", updateAnimation);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      resolutionQuery?.removeEventListener("change", watchResolution);
      reducedMotion.removeEventListener("change", updateAnimation);
      document.removeEventListener("visibilitychange", updateAnimation);
    };
  }, []);

  return <canvas ref={canvasRef} className="background-particles" />;
}
