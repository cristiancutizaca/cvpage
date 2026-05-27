"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// ─── Star canvas ──────────────────────────────────────────────────────────────
function StarCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    interface Star { x:number;y:number;r:number;opacity:number;speed:number;phase:number;color:string; }
    const cols = ["#ffffff","#e8e0ff","#c8b8ff","#b0c8ff","#d0e8ff"];
    const stars: Star[] = Array.from({length:260},()=>({ x:Math.random()*canvas.width, y:Math.random()*canvas.height, r:Math.random()*1.6+0.2, opacity:Math.random()*0.65+0.2, speed:Math.random()*0.014+0.004, phase:Math.random()*Math.PI*2, color:cols[Math.floor(Math.random()*cols.length)] }));
    const sparkles: Star[] = Array.from({length:10},()=>({ x:Math.random()*canvas.width, y:Math.random()*canvas.height, r:Math.random()*2+1.4, opacity:Math.random()*0.5+0.5, speed:Math.random()*0.007+0.003, phase:Math.random()*Math.PI*2, color:"#ffffff" }));
    let t=0, raf:number;
    const draw=()=>{
      ctx.clearRect(0,0,canvas.width,canvas.height);
      for(const s of stars){ const op=s.opacity*(0.5+0.5*Math.sin(t*s.speed+s.phase)); ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2); ctx.fillStyle=s.color; ctx.globalAlpha=op; ctx.fill(); }
      for(const s of sparkles){ const op=s.opacity*(0.4+0.6*Math.sin(t*s.speed*0.7+s.phase)); ctx.globalAlpha=op*0.5; const g=ctx.createRadialGradient(s.x,s.y,0,s.x,s.y,s.r*7); g.addColorStop(0,"rgba(255,255,255,0.8)"); g.addColorStop(1,"rgba(255,255,255,0)"); ctx.beginPath(); ctx.arc(s.x,s.y,s.r*7,0,Math.PI*2); ctx.fillStyle=g; ctx.fill(); ctx.globalAlpha=op; ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2); ctx.fillStyle="#ffffff"; ctx.fill(); ctx.globalAlpha=op*0.4; ctx.strokeStyle="#ffffff"; ctx.lineWidth=0.5; const fl=s.r*9; ctx.beginPath(); ctx.moveTo(s.x-fl,s.y); ctx.lineTo(s.x+fl,s.y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(s.x,s.y-fl); ctx.lineTo(s.x,s.y+fl); ctx.stroke(); }
      ctx.globalAlpha=1; t++; raf=requestAnimationFrame(draw);
    };
    draw();
    return ()=>{ cancelAnimationFrame(raf); window.removeEventListener("resize",resize); };
  },[]);
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{mixBlendMode:"screen"}} />;
}

// ─── Orbital pass wrapper ─────────────────────────────────────────────────────
// The planet travels from one side to the other along a very shallow arc.
// Fades in from the edge, peaks in the middle, fades out to the other edge.
// orbitYFrac = 0..1, fraction of viewport height for the orbital path center
function OrbitalPass({
  orbitYFrac, size, direction, delay, duration, peakOpacity, children,
}: {
  orbitYFrac: number; size: number; direction: "ltr"|"rtl";
  delay: number; duration: number; peakOpacity: number; children: React.ReactNode;
}) {
  // Slight arc dip in the middle to simulate curvature
  const arcDip = size * 0.06;
  const startX = direction === "ltr" ? -(size + 60) : (typeof window !== "undefined" ? window.innerWidth : 1440) + 60;
  const endX   = direction === "ltr" ? (typeof window !== "undefined" ? window.innerWidth : 1440) + 60 : -(size + 60);

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        top: `calc(${orbitYFrac * 100}vh - ${size / 2}px)`,
        left: 0, width: "100vw", height: size,
      }}
    >
      <motion.div
        style={{ position: "absolute", top: 0, width: size, height: size }}
        initial={{ x: startX, y: 0, opacity: 0 }}
        animate={{
          x: [startX, startX * 0.4, 0, endX * 0.4, endX],
          y: [0, arcDip * 0.5, arcDip, arcDip * 0.5, 0],
          opacity: [0, peakOpacity * 0.25, peakOpacity, peakOpacity * 0.25, 0],
        }}
        transition={{
          duration, delay,
          repeat: Infinity,
          ease: "linear",
          times: [0, 0.12, 0.5, 0.88, 1],
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

// ─── Saturn shadow silhouette ─────────────────────────────────────────────────
function SaturnShadow({ size }: { size: number }) {
  const rW = size * 2.55;
  const rH = size * 0.30;
  const rX = -(rW - size) / 2;
  const rY_center = (size - rH) / 2;

  return (
    <div style={{ position:"relative", width: rW, height: size, left: rX }}>
      {/* Ring behind planet */}
      <div style={{ position:"absolute", top: rY_center, left:0, width: rW, height: rH, borderRadius:"50%",
        border: `${Math.max(2, size*0.026)}px solid rgba(18,4,45,0.88)`,
        boxShadow: `0 0 ${size*0.15}px rgba(8,2,28,0.55), inset 0 0 ${size*0.1}px rgba(4,1,18,0.45)`,
        transform:"rotateX(70deg)", zIndex:1 }} />
      {/* Inner ring band */}
      <div style={{ position:"absolute", top: rY_center + rH*0.12, left: rW*0.09, width: rW*0.82, height: rH*0.76,
        borderRadius:"50%", border:`${Math.max(1.5,size*0.016)}px solid rgba(12,2,32,0.6)`,
        transform:"rotateX(70deg)", zIndex:1 }} />
      {/* Planet body */}
      <div style={{ position:"absolute", top:0, left:(rW-size)/2, width:size, height:size, borderRadius:"50%",
        background:`radial-gradient(circle at 38% 30%, rgba(18,6,45,0.5) 0%, rgba(9,2,26,0.8) 42%, rgba(3,0,12,0.94) 78%, rgba(1,0,5,0.99) 100%)`,
        boxShadow:`inset -${size*0.14}px -${size*0.09}px ${size*0.28}px rgba(0,0,0,0.72), 0 0 ${size*0.55}px rgba(100,40,180,0.07)`,
        zIndex:2 }} />
      {/* Ring front half (clips over planet) */}
      <div style={{ position:"absolute", top: rY_center, left:0, width: rW, height: rH, borderRadius:"50%",
        border: `${Math.max(2,size*0.026)}px solid rgba(18,4,45,0.75)`,
        transform:"rotateX(70deg)", clipPath:"inset(50% 0 0 0)", zIndex:3 }} />
    </div>
  );
}

// ─── Neptune shadow silhouette ────────────────────────────────────────────────
function NeptuneShadow({ size }: { size: number }) {
  return (
    <div style={{ position:"relative", width: size, height: size }}>
      {/* Faint atmosphere glow */}
      <div style={{ position:"absolute", inset: -size*0.14, borderRadius:"50%",
        background:"radial-gradient(circle, rgba(15,22,70,0.12) 0%, transparent 68%)",
        filter:`blur(${size*0.1}px)` }} />
      {/* Thin ring hint */}
      <div style={{ position:"absolute", top:"50%", left:"50%",
        width: size*1.7, height: size*0.21,
        marginLeft:-(size*1.7)/2, marginTop:-(size*0.21)/2,
        borderRadius:"50%", border:"1.5px solid rgba(12,16,55,0.42)",
        transform:"rotateX(74deg)" }} />
      {/* Body */}
      <div style={{ position:"absolute", inset:0, borderRadius:"50%",
        background:`radial-gradient(circle at 35% 30%, rgba(12,18,65,0.48) 0%, rgba(6,10,40,0.8) 42%, rgba(2,4,20,0.94) 76%, rgba(1,1,8,0.99) 100%)`,
        boxShadow:`inset -${size*0.12}px -${size*0.08}px ${size*0.24}px rgba(0,0,18,0.72), 0 0 ${size*0.45}px rgba(25,40,140,0.08)` }} />
    </div>
  );
}

// ─── Generic small planet shadow ──────────────────────────────────────────────
function DarkPlanet({ size }: { size: number }) {
  return (
    <div style={{ width:size, height:size, borderRadius:"50%",
      background:`radial-gradient(circle at 36% 30%, rgba(10,4,30,0.5) 0%, rgba(5,1,16,0.85) 52%, rgba(1,0,7,0.97) 100%)`,
      boxShadow:`inset -${size*0.13}px -${size*0.09}px ${size*0.26}px rgba(0,0,0,0.72)` }} />
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────
export default function PlanetField() {
  const [mounted, setMounted] = useState(false);
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 2000], [0, -80]);
  useEffect(() => { setMounted(true); }, []);

  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
      aria-hidden="true"
      style={{
        background:`
          radial-gradient(ellipse 110% 65% at 68% 38%, rgba(90,20,160,0.52) 0%, rgba(50,10,110,0.38) 22%, rgba(20,5,60,0.22) 52%, transparent 78%),
          radial-gradient(ellipse 75% 55% at 18% 68%, rgba(28,8,88,0.42) 0%, rgba(10,4,38,0.28) 40%, transparent 68%),
          radial-gradient(ellipse 55% 45% at 88% 12%, rgba(38,18,115,0.32) 0%, transparent 58%),
          linear-gradient(165deg,#060118 0%,#09021f 28%,#070014 58%,#030010 100%)
        `,
      }}
    >
      {mounted && <StarCanvas />}

      {/* Nebula clouds */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <div className="absolute" style={{ top:"-8%",right:"-4%",width:"72%",height:"68%", background:"radial-gradient(ellipse 78% 78% at 58% 42%,rgba(155,55,235,0.2) 0%,rgba(115,38,195,0.15) 22%,rgba(75,18,145,0.1) 46%,rgba(38,8,86,0.05) 70%,transparent 88%)",filter:"blur(28px)",animation:"nebula-breathe 18s ease-in-out infinite" }} />
        <div className="absolute" style={{ top:"12%",left:"-8%",width:"58%",height:"52%", background:"radial-gradient(ellipse 68% 68% at 32% 48%,rgba(75,75,195,0.14) 0%,rgba(55,45,172,0.1) 32%,rgba(38,28,125,0.06) 62%,transparent 82%)",filter:"blur(38px)",animation:"nebula-breathe 24s ease-in-out infinite 6s" }} />
        <div className="absolute" style={{ top:"18%",right:"12%",width:"38%",height:"38%", background:"radial-gradient(ellipse 58% 58% at 50% 50%,rgba(195,95,248,0.18) 0%,rgba(152,65,212,0.12) 32%,rgba(95,35,172,0.06) 62%,transparent 82%)",filter:"blur(18px)",animation:"nebula-breathe 14s ease-in-out infinite 3s" }} />
      </motion.div>

      {/* ── Orbital passes — you are the center ─────────────────────────────── */}
      {mounted && (
        <>
          {/* SATURN — main feature. Large, unmistakable silhouette.
              First pass: lower-right area, right-to-left, large */}
          <OrbitalPass orbitYFrac={0.62} size={300} direction="rtl"
            delay={5} duration={115} peakOpacity={0.80}>
            <SaturnShadow size={300} />
          </OrbitalPass>

          {/* SATURN — second pass, upper area, left-to-right, slightly smaller */}
          <OrbitalPass orbitYFrac={0.30} size={230} direction="ltr"
            delay={60} duration={115} peakOpacity={0.65}>
            <SaturnShadow size={230} />
          </OrbitalPass>

          {/* NEPTUNE — large, slower, upper-mid */}
          <OrbitalPass orbitYFrac={0.44} size={200} direction="ltr"
            delay={22} duration={100} peakOpacity={0.55}>
            <NeptuneShadow size={200} />
          </OrbitalPass>

          {/* NEPTUNE — second pass, low area */}
          <OrbitalPass orbitYFrac={0.78} size={155} direction="rtl"
            delay={72} duration={100} peakOpacity={0.45}>
            <NeptuneShadow size={155} />
          </OrbitalPass>

          {/* Small dark planet — quick inner orbit pass, top */}
          <OrbitalPass orbitYFrac={0.14} size={55} direction="rtl"
            delay={2} duration={55} peakOpacity={0.40}>
            <DarkPlanet size={55} />
          </OrbitalPass>

          {/* Small dark planet — slow outer orbit, bottom */}
          <OrbitalPass orbitYFrac={0.88} size={42} direction="ltr"
            delay={38} duration={75} peakOpacity={0.32}>
            <DarkPlanet size={42} />
          </OrbitalPass>

          {/* Tiny distant dot */}
          <OrbitalPass orbitYFrac={0.52} size={22} direction="ltr"
            delay={12} duration={48} peakOpacity={0.25}>
            <DarkPlanet size={22} />
          </OrbitalPass>
        </>
      )}

      <style jsx global>{`
        @keyframes nebula-breathe {
          0%,100%{opacity:1;transform:scale(1)}
          50%{opacity:.7;transform:scale(1.04)}
        }
      `}</style>
    </div>
  );
}
