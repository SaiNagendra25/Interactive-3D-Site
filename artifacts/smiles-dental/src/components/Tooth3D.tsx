import { useRef, useEffect, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

export function Tooth3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const springConfig = { stiffness: 120, damping: 20, mass: 0.8 };
  const rotateX = useSpring(useTransform(() => mouse.y * -18), springConfig);
  const rotateY = useSpring(useTransform(() => mouse.x * 18), springConfig);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      setMouse({
        x: (e.clientX - cx) / (rect.width / 2),
        y: (e.clientY - cy) / (rect.height / 2),
      });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full flex items-center justify-center" style={{ perspective: "1000px" }}>
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        animate={{ y: [0, -18, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative select-none"
      >
        {/* Glow orbs behind */}
        <div className="absolute inset-0 -z-10 flex items-center justify-center">
          <div className="w-72 h-72 rounded-full bg-primary/20 blur-3xl animate-pulse" />
        </div>
        <div className="absolute inset-0 -z-10 flex items-center justify-center">
          <div className="w-48 h-48 rounded-full bg-accent/20 blur-2xl" style={{ animation: "pulse 3s ease-in-out 1s infinite" }} />
        </div>

        {/* Main SVG Tooth */}
        <svg
          viewBox="0 0 220 260"
          width="280"
          height="320"
          className="drop-shadow-2xl"
          style={{ filter: "drop-shadow(0 20px 40px rgba(13,148,136,0.35))" }}
        >
          <defs>
            <linearGradient id="toothGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f0faf9" />
              <stop offset="50%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#ccf0ee" />
            </linearGradient>
            <linearGradient id="toothShine" x1="0%" y1="0%" x2="60%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
            <linearGradient id="rootGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d0f0ed" />
              <stop offset="100%" stopColor="#a8e6e1" />
            </linearGradient>
            <filter id="toothShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#0D9488" floodOpacity="0.25" />
            </filter>
            <radialGradient id="gloss" cx="35%" cy="30%" r="50%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.8)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </radialGradient>
          </defs>

          {/* Crown (top molar shape) */}
          <path
            d="M 45 90
               C 42 70, 30 55, 38 40
               C 45 28, 62 25, 75 32
               C 82 18, 98 12, 110 18
               C 122 12, 138 18, 145 32
               C 158 25, 175 28, 182 40
               C 190 55, 178 70, 175 90
               C 178 110, 174 130, 168 148
               C 162 160, 145 162, 130 158
               C 120 165, 100 165, 90 158
               C 75 162, 58 160, 52 148
               C 46 130, 42 110, 45 90 Z"
            fill="url(#toothGrad)"
            filter="url(#toothShadow)"
            stroke="#b2deda"
            strokeWidth="1.5"
          />

          {/* Glossy overlay */}
          <path
            d="M 55 90
               C 52 73, 42 58, 50 45
               C 56 35, 70 32, 82 38
               C 88 24, 102 18, 110 22
               C 118 18, 132 24, 138 38
               L 80 42 Z"
            fill="url(#gloss)"
          />

          {/* Cusps highlights */}
          <ellipse cx="75" cy="38" rx="8" ry="6" fill="rgba(255,255,255,0.6)" transform="rotate(-15,75,38)" />
          <ellipse cx="145" cy="38" rx="8" ry="6" fill="rgba(255,255,255,0.6)" transform="rotate(15,145,38)" />
          <ellipse cx="110" cy="24" rx="9" ry="5" fill="rgba(255,255,255,0.7)" />

          {/* Tooth fissure lines */}
          <path d="M 95 95 Q 110 90 125 95" stroke="#c8e8e5" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M 110 80 Q 110 95 110 112" stroke="#c8e8e5" strokeWidth="2" fill="none" strokeLinecap="round" />

          {/* Roots */}
          <path
            d="M 90 158 C 82 175, 80 200, 75 220 C 72 235, 78 248, 86 248 C 94 248, 96 235, 92 218"
            fill="url(#rootGrad)"
            stroke="#9dd4cf"
            strokeWidth="1.5"
          />
          <path
            d="M 130 158 C 138 175, 140 200, 145 220 C 148 235, 142 248, 134 248 C 126 248, 124 235, 128 218"
            fill="url(#rootGrad)"
            stroke="#9dd4cf"
            strokeWidth="1.5"
          />
          <path
            d="M 110 162 C 110 180, 108 205, 106 225 C 104 240, 110 250, 118 248 C 126 246, 128 232, 122 218"
            fill="url(#rootGrad)"
            stroke="#9dd4cf"
            strokeWidth="1.5"
          />

          {/* Teal accent ring at crown base */}
          <path
            d="M 52 148 C 58 160, 75 162, 90 158 C 100 165, 120 165, 130 158 C 145 162, 162 160, 168 148"
            stroke="#0D9488"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            opacity="0.4"
          />
        </svg>

        {/* Floating sparkle dots */}
        {[
          { cx: -60, cy: -80, size: 8, delay: 0 },
          { cx: 80, cy: -60, size: 6, delay: 0.8 },
          { cx: 100, cy: 40, size: 5, delay: 1.6 },
          { cx: -80, cy: 30, size: 7, delay: 2.4 },
          { cx: 30, cy: 120, size: 5, delay: 1.2 },
        ].map((dot, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-primary/60"
            style={{
              width: dot.size,
              height: dot.size,
              left: `calc(50% + ${dot.cx}px)`,
              top: `calc(50% + ${dot.cy}px)`,
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [0.8, 1.3, 0.8],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              delay: dot.delay,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Accent ring */}
        <motion.div
          className="absolute inset-0 m-auto rounded-full border-2 border-primary/20"
          style={{ width: 300, height: 300, top: "50%", left: "50%", transform: "translate(-50%,-50%)" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-0 m-auto rounded-full border border-accent/20"
          style={{ width: 360, height: 360, top: "50%", left: "50%", transform: "translate(-50%,-50%)" }}
          animate={{ rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>
    </div>
  );
}
