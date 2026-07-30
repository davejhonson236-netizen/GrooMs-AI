"use client";

import { useEffect, useRef } from "react";

export default function AuroraBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      time += 0.002;
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      // Warm gold aurora blobs
      const blobs = [
        { cx: 0.3, cy: 0.2, r: 0.5, color: "202,138,4", speed: 1, phase: 0 },
        { cx: 0.7, cy: 0.3, r: 0.4, color: "234,179,8", speed: 0.7, phase: 2 },
        { cx: 0.5, cy: 0.5, r: 0.6, color: "37,99,235", speed: 0.5, phase: 4 },
        { cx: 0.2, cy: 0.6, r: 0.35, color: "202,138,4", speed: 0.8, phase: 1 },
      ];

      blobs.forEach((blob) => {
        const x = w * (blob.cx + 0.15 * Math.sin(time * blob.speed + blob.phase));
        const y = h * (blob.cy + 0.1 * Math.cos(time * blob.speed * 0.8 + blob.phase));
        const r = w * blob.r;

        const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
        gradient.addColorStop(0, `rgba(${blob.color}, 0.1)`);
        gradient.addColorStop(0.4, `rgba(${blob.color}, 0.04)`);
        gradient.addColorStop(1, `rgba(${blob.color}, 0)`);

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.7 }}
    />
  );
}