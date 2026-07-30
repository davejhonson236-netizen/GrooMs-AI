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
      time += 0.003;
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      const layers = [
        { color: "108,92,231", offset: 0 },
        { color: "162,155,254", offset: 0.5 },
        { color: "0,206,201", offset: 1 },
      ];

      layers.forEach((layer, index) => {
        const gradient = ctx.createRadialGradient(
          w * (0.3 + 0.4 * Math.sin(time + index * 2)),
          h * (0.2 + 0.3 * Math.cos(time * 0.7 + index * 3)),
          0,
          w * (0.3 + 0.4 * Math.sin(time + index * 2)),
          h * (0.2 + 0.3 * Math.cos(time * 0.7 + index * 3)),
          w * 0.6
        );

        gradient.addColorStop(0, `rgba(${layer.color}, 0.12)`);
        gradient.addColorStop(0.5, `rgba(${layer.color}, 0.06)`);
        gradient.addColorStop(1, `rgba(${layer.color}, 0)`);

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);
      });

      // Additional mesh blobs
      for (let i = 0; i < 3; i++) {
        const x = w * (0.1 + 0.8 * Math.sin(time * 0.5 + i * 4.2));
        const y = h * (0.1 + 0.8 * Math.cos(time * 0.4 + i * 3.7));
        const r = w * (0.2 + 0.1 * Math.sin(time + i * 2));

        const blob = ctx.createRadialGradient(x, y, 0, x, y, r);
        blob.addColorStop(0, `rgba(108,92,231, ${0.04 + 0.02 * Math.sin(time + i)})`);
        blob.addColorStop(1, "rgba(108,92,231, 0)");

        ctx.fillStyle = blob;
        ctx.fillRect(0, 0, w, h);
      }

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
      style={{ opacity: 0.8 }}
    />
  );
}