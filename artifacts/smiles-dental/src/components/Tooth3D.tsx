import { useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

export function Tooth3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    mouseRef.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);

    let t = 0;

    const draw = () => {
      const W = canvas.offsetWidth;
      const H = canvas.offsetHeight;
      ctx.clearRect(0, 0, W, H);

      const cx = W / 2 + (mouseRef.current.x - 0.5) * 18;
      const cy = H / 2 + (mouseRef.current.y - 0.5) * 12;

      // ── Ambient glow ────────────────────────────────────────
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 220);
      glow.addColorStop(0, "rgba(13,148,136,0.10)");
      glow.addColorStop(0.5, "rgba(13,148,136,0.04)");
      glow.addColorStop(1, "rgba(13,148,136,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // ── Outer pulsing ring ───────────────────────────────────
      const pulse = 0.5 + 0.5 * Math.sin(t * 0.9);
      const outerR = 145 + pulse * 6;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(13,148,136,${0.07 + pulse * 0.06})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // ── Middle dashed ring ───────────────────────────────────
      const midR = 112;
      ctx.setLineDash([4, 10]);
      ctx.beginPath();
      ctx.arc(cx, cy, midR, t * 0.25, t * 0.25 + Math.PI * 2);
      ctx.strokeStyle = "rgba(13,148,136,0.18)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);

      // ── Orbiting dots ────────────────────────────────────────
      const orbitDots = [
        { angle: t * 0.4, r: 112, size: 4, alpha: 0.7 },
        { angle: t * 0.4 + (Math.PI * 2) / 3, r: 112, size: 3, alpha: 0.5 },
        { angle: t * 0.4 + (Math.PI * 4) / 3, r: 112, size: 3.5, alpha: 0.6 },
        { angle: -t * 0.22 + 0.5, r: 145, size: 2.5, alpha: 0.3 },
        { angle: -t * 0.22 + 0.5 + Math.PI, r: 145, size: 2.5, alpha: 0.3 },
      ];
      orbitDots.forEach(({ angle, r, size, alpha }) => {
        const ox = cx + Math.cos(angle) * r;
        const oy = cy + Math.sin(angle) * r;
        const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, size * 2.5);
        g.addColorStop(0, `rgba(13,148,136,${alpha})`);
        g.addColorStop(1, "rgba(13,148,136,0)");
        ctx.beginPath();
        ctx.arc(ox, oy, size * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(ox, oy, size * 0.7, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(13,148,136,${alpha + 0.2})`;
        ctx.fill();
      });

      // ── Tooth silhouette ─────────────────────────────────────
      const floatY = Math.sin(t * 0.7) * 7;
      const tx = cx;
      const ty = cy + floatY;
      const ts = 0.82; // scale

      ctx.save();
      ctx.translate(tx, ty);
      ctx.scale(ts, ts);

      // soft shadow
      ctx.shadowColor = "rgba(13,148,136,0.22)";
      ctx.shadowBlur = 28;
      ctx.shadowOffsetY = 10;

      // crown fill
      const crownGrad = ctx.createLinearGradient(-55, -72, 55, 72);
      crownGrad.addColorStop(0, "#f0fafa");
      crownGrad.addColorStop(0.45, "#ffffff");
      crownGrad.addColorStop(1, "#d4f0ed");

      ctx.beginPath();
      // molar crown path (centered at 0,0)
      ctx.moveTo(-52, 10);
      ctx.bezierCurveTo(-54, -8, -64, -22, -54, -38);
      ctx.bezierCurveTo(-46, -52, -28, -56, -16, -48);
      ctx.bezierCurveTo(-8, -64, 8, -64, 16, -48);
      ctx.bezierCurveTo(28, -56, 46, -52, 54, -38);
      ctx.bezierCurveTo(64, -22, 54, -8, 52, 10);
      ctx.bezierCurveTo(54, 26, 50, 44, 44, 56);
      ctx.bezierCurveTo(38, 64, 24, 64, 14, 56);
      ctx.bezierCurveTo(8, 68, -8, 68, -14, 56);
      ctx.bezierCurveTo(-24, 64, -38, 64, -44, 56);
      ctx.bezierCurveTo(-50, 44, -54, 26, -52, 10);
      ctx.closePath();
      ctx.fillStyle = crownGrad;
      ctx.fill();
      ctx.strokeStyle = "rgba(13,148,136,0.2)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.shadowColor = "transparent";
      ctx.shadowBlur = 0;

      // gloss highlight
      const gloss = ctx.createRadialGradient(-18, -32, 0, -18, -32, 48);
      gloss.addColorStop(0, "rgba(255,255,255,0.72)");
      gloss.addColorStop(1, "rgba(255,255,255,0)");
      ctx.beginPath();
      ctx.ellipse(-14, -30, 28, 22, -0.4, 0, Math.PI * 2);
      ctx.fillStyle = gloss;
      ctx.fill();

      // cusp tips
      [
        [-16, -54],
        [16, -54],
        [-40, -44],
        [40, -44],
      ].forEach(([ex, ey]) => {
        const cg = ctx.createRadialGradient(ex, ey, 0, ex, ey, 10);
        cg.addColorStop(0, "rgba(255,255,255,0.6)");
        cg.addColorStop(1, "rgba(255,255,255,0)");
        ctx.beginPath();
        ctx.arc(ex, ey, 10, 0, Math.PI * 2);
        ctx.fillStyle = cg;
        ctx.fill();
      });

      // fissure lines
      ctx.strokeStyle = "rgba(180,222,218,0.55)";
      ctx.lineWidth = 1.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-18, 14);
      ctx.quadraticCurveTo(0, 8, 18, 14);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -8);
      ctx.quadraticCurveTo(0, 8, 0, 26);
      ctx.stroke();

      // roots
      const rootGrad = ctx.createLinearGradient(0, 60, 0, 115);
      rootGrad.addColorStop(0, "#cceee9");
      rootGrad.addColorStop(1, "#a8ddd7");
      [
        { x: -26, cx1: -30, cx2: -28, endX: -24 },
        { x: 0, cx1: 0, cx2: 0, endX: 2 },
        { x: 26, cx1: 30, cx2: 28, endX: 26 },
      ].forEach(({ x, cx1, cx2, endX }) => {
        ctx.beginPath();
        ctx.moveTo(x - 8, 62);
        ctx.bezierCurveTo(x - 8 + cx1 * 0.12, 82, endX - 8, 98, endX - 6, 112);
        ctx.bezierCurveTo(endX - 2, 122, endX + 8, 118, endX + 10, 108);
        ctx.bezierCurveTo(endX + 10 + cx2 * 0.08, 96, x + 8, 80, x + 8, 62);
        ctx.closePath();
        ctx.fillStyle = rootGrad;
        ctx.strokeStyle = "rgba(13,148,136,0.15)";
        ctx.lineWidth = 1;
        ctx.fill();
        ctx.stroke();
      });

      ctx.restore();

      // ── Floating micro-particles ─────────────────────────────
      for (let i = 0; i < 5; i++) {
        const angle = (i / 5) * Math.PI * 2 + t * (i % 2 === 0 ? 0.18 : -0.14);
        const radius = 74 + Math.sin(t * 0.6 + i) * 10;
        const px = cx + Math.cos(angle) * radius;
        const py = cy + Math.sin(angle) * radius - 10;
        const pa = 0.15 + 0.12 * Math.sin(t * 1.1 + i);
        ctx.beginPath();
        ctx.arc(px, py, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(13,148,136,${pa})`;
        ctx.fill();
      }

      t += 0.016;
      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [handleMouseMove]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="w-full h-full flex items-center justify-center"
      data-testid="hero-canvas-wrapper"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ display: "block" }}
      />
    </motion.div>
  );
}
