"use client";

import { useEffect, useRef } from "react";

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}

export default function WaveformCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let frame = 0;
    let phase = 0;
    const bars = 64;

    function resize() {
      if (!canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      const baseY = h * 0.62;
      const spacing = w / bars;

      for (let i = 0; i < bars; i++) {
        const t = i / bars;
        const n =
          Math.sin(t * Math.PI * 3 + phase) *
          Math.cos(t * Math.PI * 1.3 - phase * 0.6);
        const amp = 0.15 + 0.85 * Math.pow(Math.sin(t * Math.PI), 1.6);
        const barH = Math.abs(n) * h * 0.22 * amp + 4;
        const x = i * spacing + spacing * 0.3;

        const grad = ctx.createLinearGradient(0, baseY - barH, 0, baseY + barH);
        grad.addColorStop(0, "rgba(125,211,252,0.65)");
        grad.addColorStop(1, "rgba(76,124,255,0.05)");
        ctx.fillStyle = grad;

        const bw = spacing * 0.42;
        roundRect(ctx, x, baseY - barH, bw, barH * 2, bw / 2);
        ctx.fill();
      }

      phase += 0.018;
      frame = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} id="waveCanvas" aria-hidden="true" />;
}
