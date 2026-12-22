"use client";

import { useEffect, useRef } from "react";

type SymbolKind = "note-single" | "note-double" | "note-beam" | "headphones";

interface FloatingSymbol {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotSpeed: number;
  swayAmp: number;
  swaySpeed: number;
  baseAlpha: number;
  phase: number;
  pulseSpeed: number;
  color: string;
  kind: SymbolKind;
}

const NOTE_GLYPHS: Record<Exclude<SymbolKind, "headphones">, string> = {
  "note-single": "♪",
  "note-double": "♫",
  "note-beam": "♬",
};

function drawHeadphones(ctx: CanvasRenderingContext2D, size: number) {
  const r = size * 0.44;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = Math.max(1.5, size * 0.11);

  // Headband arc
  ctx.beginPath();
  ctx.arc(0, 0, r, Math.PI * 1.05, Math.PI * 1.95);
  ctx.stroke();

  // Left earcup
  ctx.beginPath();
  ctx.roundRect(-r - size * 0.08, -size * 0.04, size * 0.22, size * 0.36, size * 0.08);
  ctx.fill();

  // Right earcup
  ctx.beginPath();
  ctx.roundRect(r - size * 0.14, -size * 0.04, size * 0.22, size * 0.36, size * 0.08);
  ctx.fill();
}

export default function CanvasParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let mouse = { x: -9999, y: -9999 };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    const handleMouseMove = (e: MouseEvent) => {
      mouse = { x: e.clientX, y: e.clientY };
    };
    const handleMouseLeave = () => {
      mouse = { x: -9999, y: -9999 };
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    const symbolCount = 18;
    const colors = ["#D4AF6A", "#B88E44", "#E5927F", "#8C6319", "#C99738"];
    const kinds: SymbolKind[] = [
      "note-single",
      "note-double",
      "note-beam",
      "headphones",
      "note-double",
      "headphones",
    ];
    const symbols: FloatingSymbol[] = [];

    for (let i = 0; i < symbolCount; i++) {
      symbols.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: -0.2 - Math.random() * 0.3,
        size: 12 + Math.random() * 10,
        rotation: (Math.random() - 0.5) * 0.3,
        rotSpeed: (Math.random() - 0.5) * 0.004,
        swayAmp: 0.15 + Math.random() * 0.25,
        swaySpeed: 0.01 + Math.random() * 0.015,
        baseAlpha: 0.26 + Math.random() * 0.28,
        phase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.012 + Math.random() * 0.015,
        color: colors[Math.floor(Math.random() * colors.length)],
        kind: kinds[i % kinds.length],
      });
    }

    let tick = 0;
    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < symbols.length; i++) {
        const s = symbols[i];
        s.x += s.vx + Math.sin(tick * s.swaySpeed + s.phase) * s.swayAmp;
        s.y += s.vy;
        s.rotation += s.rotSpeed;

        // Subtle cursor highlight & gentle nudge
        const mdx = mouse.x - s.x;
        const mdy = mouse.y - s.y;
        const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
        const nearMouse = mDist < 170;
        if (nearMouse && mDist > 1) {
          s.x += (mdx / mDist) * 0.2;
          s.y += (mdy / mDist) * 0.2;
        }

        if (s.y < -30) {
          s.y = height + 30;
          s.x = Math.random() * width;
        }
        if (s.x < -30) s.x = width + 30;
        if (s.x > width + 30) s.x = -30;

        const twinkle = 0.8 + 0.2 * Math.sin(tick * s.pulseSpeed + s.phase);
        const alpha = Math.min(0.6, s.baseAlpha * twinkle + (nearMouse ? 0.14 : 0));
        const scale = nearMouse ? 1.12 : 1;

        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rotation);
        ctx.scale(scale, scale);

        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.strokeStyle = s.color;
        ctx.shadowBlur = nearMouse ? 14 : 8;
        ctx.shadowColor = s.color;

        if (s.kind === "headphones") {
          drawHeadphones(ctx, s.size);
        } else {
          ctx.font = `600 ${Math.round(s.size)}px Georgia, serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(NOTE_GLYPHS[s.kind], 0, 0);
        }

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-60"
      aria-hidden="true"
    />
  );
}
