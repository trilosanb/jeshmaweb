import React, { useState } from 'react';
import { Pill, ShieldCheck, Sparkles, Activity, CheckCircle2 } from 'lucide-react';

export default function BiotechSynthesis() {
  const [activeHotspot, setActiveHotspot] = useState(null);

  // Define interactive hotspots around the capsule
  const hotspots = [
    {
      id: 'purity',
      title: 'Active Purity',
      metric: '99.9% HPLC',
      desc: 'Formulated using premium, certified active ingredients sourced from audited WHO-GMP compliant facilities.',
      icon: <Sparkles className="h-4 w-4" />,
      colorClass: 'text-brand-green border-brand-green/30 bg-brand-green/10',
      position: 'absolute -top-4 -left-6'
    },
    {
      id: 'bioavail',
      title: 'Bioavailability',
      metric: 'High Absorption',
      desc: 'Optimized molecular matrices ensure maximum clinical efficacy and rapid absorption in therapeutic applications.',
      icon: <Activity className="h-4 w-4" />,
      colorClass: 'text-brand-blueLight border-brand-blue/30 bg-brand-blue/10',
      position: 'absolute -bottom-6 -right-6'
    },
    {
      id: 'stability',
      title: 'Alu-Alu Shield',
      metric: 'Moisture Control',
      desc: 'Hermetically sealed multi-layered aluminum packaging protects the formulation from degradation, light, and humidity.',
      icon: <ShieldCheck className="h-4 w-4" />,
      colorClass: 'text-brand-red border-brand-red/30 bg-brand-red/10',
      position: 'absolute top-1/2 -left-16 -translate-y-1/2'
    }
  ];

  // Helper for rendering DNA helix rows
  const helixRows = Array.from({ length: 12 }, (_, i) => i);

  return (
    <div className="relative w-full max-w-[420px] aspect-square flex items-center justify-center overflow-visible select-none biotech-hover-perspective">
      
      {/* 1. Deep Layer Rotating Decorative Grids (Vite/React themed schematic backdrop) */}
      <div className="absolute inset-0 flex items-center justify-center animate-spin-slow opacity-20 pointer-events-none">
        <svg className="w-[90%] h-[90%] text-brand-green" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
          <circle cx="50" cy="50" r="42" strokeDasharray="3 3" />
          <circle cx="50" cy="50" r="28" strokeDasharray="1 4" />
          <line x1="8" y1="50" x2="92" y2="50" />
          <line x1="50" y1="8" x2="50" y2="92" />
        </svg>
      </div>

      <div className="absolute inset-0 flex items-center justify-center animate-spin-reverse-slow opacity-15 pointer-events-none">
        <svg className="w-[100%] h-[100%] text-brand-blueLight" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.35">
          <circle cx="50" cy="50" r="48" strokeDasharray="2 6" />
          <polygon points="50,5 89,27.5 89,72.5 50,95 11,72.5 11,27.5" />
        </svg>
      </div>

      {/* 2. Rotating 3D DNA Helix Backdrop (Vertical Holographic Stream) */}
      <div className="absolute h-[85%] w-[80px] flex flex-col justify-between items-center opacity-40 pointer-events-none select-none z-0">
        {helixRows.map((index) => {
          const delay = `${index * -0.25}s`;
          return (
            <div 
              key={index} 
              className="relative w-full h-4 flex items-center justify-center"
            >
              {/* Connector line (base pair rung) */}
              <div 
                className="absolute w-full h-[1.5px] bg-slate-700/40 animate-dna-rung origin-center" 
                style={{ animationDelay: delay }}
              />
              {/* Left Strand Node */}
              <div 
                className="absolute h-2.5 w-2.5 rounded-full bg-brand-green shadow-[0_0_8px_rgba(36,161,72,0.8)] animate-dna-left"
                style={{ animationDelay: delay }}
              />
              {/* Right Strand Node */}
              <div 
                className="absolute h-2.5 w-2.5 rounded-full bg-brand-blueLight shadow-[0_0_8px_rgba(56,189,248,0.8)] animate-dna-right"
                style={{ animationDelay: delay }}
              />
            </div>
          );
        })}
      </div>

      {/* 3. Central Glowing Reactor Core (Floating Medicine Capsule) */}
      <div className="relative w-[130px] h-[220px] flex flex-col items-center justify-center animate-float z-10">
        {/* Glowing aura around capsule */}
        <div className="absolute inset-0 rounded-full bg-brand-green/10 blur-2xl animate-pulse" />
        <div className="absolute inset-2 rounded-full bg-brand-blue/5 blur-xl animate-pulse-glow" />

        {/* The Capsule Body */}
        <div className="relative w-[56px] h-[132px] rounded-full border border-slate-700/60 bg-slate-950/70 backdrop-blur-md overflow-hidden flex flex-col shadow-[0_20px_40px_rgba(0,0,0,0.6)]">
          {/* Upper Half Capsule (Emerald Green transparent glass) */}
          <div className="relative w-full h-1/2 bg-gradient-to-b from-brand-green/40 to-brand-green/15 border-b border-brand-green/30 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-green/20 via-transparent to-white/10" />
            
            {/* Active formulation brand label inside capsule */}
            <span className="text-[7px] font-extrabold tracking-[0.2em] text-white opacity-80 uppercase rotate-90 origin-center select-none">
              Jeshma
            </span>

            {/* Rising formulation active particles */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute left-[20%] bottom-0 h-1.5 w-1.5 rounded-full bg-brand-green animate-particle-float" style={{ '--drift': '-8px', animationDelay: '0.2s', animationDuration: '3.5s' }} />
              <div className="absolute left-[50%] bottom-0 h-2 w-2 rounded-full bg-brand-greenLight animate-particle-float" style={{ '--drift': '5px', animationDelay: '1.1s', animationDuration: '4.2s' }} />
              <div className="absolute left-[70%] bottom-0 h-1 w-1 rounded-full bg-emerald-300 animate-particle-float" style={{ '--drift': '-3px', animationDelay: '2.5s', animationDuration: '3.1s' }} />
            </div>
          </div>

          {/* Lower Half Capsule (Slate Blue / Dark transparent glass) */}
          <div className="relative w-full h-1/2 bg-gradient-to-t from-slate-900/60 to-brand-blue/10 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-bl from-brand-blue/15 via-transparent to-white/5" />
            
            <span className="text-[7px] font-bold tracking-[0.1em] text-slate-400 uppercase rotate-90 origin-center select-none">
              QC PASS
            </span>

            {/* Sinking/Floating particles in bottom half */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute left-[35%] bottom-2 h-1.5 w-1.5 rounded-full bg-brand-blueLight animate-particle-float" style={{ '--drift': '8px', animationDelay: '0.8s', animationDuration: '3.8s' }} />
              <div className="absolute left-[65%] bottom-4 h-1 w-1 rounded-full bg-white animate-particle-float" style={{ '--drift': '-4px', animationDelay: '1.9s', animationDuration: '4.8s' }} />
            </div>
          </div>
        </div>

        {/* Orbiting Energy Rings in 3D perspective */}
        <svg className="absolute w-[200px] h-[200px] text-brand-green/30 pointer-events-none transform -rotate-12" viewBox="0 0 100 100">
          <ellipse cx="50" cy="50" rx="46" ry="12" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
          <ellipse cx="50" cy="50" rx="38" ry="8" fill="none" stroke="currentColor" strokeWidth="0.4" />
        </svg>

        {/* Floating Capsule Label Badge overlay */}
        <div className="absolute -bottom-4 bg-gradient-to-r from-slate-950 to-slate-900 border border-slate-700/60 rounded-xl px-3 py-1.5 shadow-md flex items-center gap-1.5">
          <Pill className="h-3.5 w-3.5 text-brand-green animate-pulse" />
          <div className="text-left leading-none">
            <p className="text-[9px] font-extrabold text-white tracking-wider">CALQIN-K27</p>
            <p className="text-[7px] text-slate-400">Softgel Formulation</p>
          </div>
        </div>
      </div>

      {/* 4. Interactive Glassmorphic Hotspot Badges (Orbiting & Hoverable) */}
      {hotspots.map((spot) => (
        <div 
          key={spot.id} 
          className={`${spot.position} z-20 group cursor-pointer`}
          onMouseEnter={() => setActiveHotspot(spot.id)}
          onMouseLeave={() => setActiveHotspot(null)}
          onClick={() => setActiveHotspot(activeHotspot === spot.id ? null : spot.id)}
        >
          {/* Pulsing visual core anchor */}
          <div className={`relative flex items-center gap-2 rounded-xl px-3 py-1.5 border backdrop-blur-md transition-all duration-300 shadow-lg ${
            activeHotspot === spot.id 
              ? 'scale-105 border-brand-green bg-slate-900 text-white shadow-brand-green/10' 
              : 'border-white/10 bg-white/10 hover:bg-white/15 text-slate-200'
          }`}>
            <span className={`rounded-full p-1 border ${spot.colorClass} group-hover:scale-110 transition-transform`}>
              {spot.icon}
            </span>
            <div className="text-left">
              <p className="text-[8px] uppercase tracking-widest text-slate-400 font-extrabold leading-none">{spot.title}</p>
              <p className="text-[10px] font-bold text-white mt-0.5 leading-none">{spot.metric}</p>
            </div>
          </div>

          {/* Expanded Detail Panel (Tooltip) */}
          <div className={`absolute left-0 mt-2 w-56 rounded-xl border border-slate-700/60 bg-slate-950/95 p-3 shadow-xl backdrop-blur-md transition-all duration-300 z-30 pointer-events-none ${
            activeHotspot === spot.id
              ? 'opacity-100 translate-y-0 visible'
              : 'opacity-0 -translate-y-1 invisible'
          }`}>
            <div className="space-y-1.5 text-left">
              <div className="flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-brand-green" />
                <h5 className="text-[11px] font-extrabold text-white uppercase tracking-wider">{spot.title} Quality</h5>
              </div>
              <p className="text-[10px] text-slate-400 leading-normal">{spot.desc}</p>
            </div>
          </div>
        </div>
      ))}
      
    </div>
  );
}
