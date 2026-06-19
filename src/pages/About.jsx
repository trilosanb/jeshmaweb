import React from 'react';
import { Target, Compass, Heart, ShieldAlert, Award, Factory, Users2, ShieldCheck } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <ShieldCheck className="h-6 w-6 text-brand-green" />,
      label: "Compromise-Free Purity",
      desc: "Every pill, capsule, and syrup batch undergoes meticulous testing. We reject materials that deviate even slightly from clinical tolerances."
    },
    {
      icon: <Users2 className="h-6 w-6 text-brand-blue" />,
      label: "Ethical Collaborations",
      desc: "We prioritize long-term B2B relationships. We protect territorial distribution rights with mutual exclusivity contracts."
    },
    {
      icon: <Heart className="h-6 w-6 text-brand-red" />,
      label: "Patient Care Centricity",
      desc: "Although we operate in B2B spaces, our ultimate compass is the recovery and safety of patients consuming our formulations."
    }
  ];

  return (
    <div className="w-full bg-slate-50">
      
      {/* 1. Header Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-brand-dark to-slate-950 px-4 py-20 sm:px-6 lg:px-8 text-white border-b border-slate-800/80">
        {/* Glowing decorative backdrops */}
        <div className="absolute inset-0 bg-[radial-gradient(#24a148_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />
        <div className="absolute -right-32 -top-32 w-[400px] h-[400px] rounded-full bg-brand-green/10 blur-[100px] animate-pulse" />
        <div className="absolute -left-32 -bottom-32 w-[400px] h-[400px] rounded-full bg-brand-blue/10 blur-[100px] animate-pulse-glow" />

        <div className="mx-auto max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-green/15 border border-brand-green/30 px-3.5 py-1 text-xs font-bold text-brand-green tracking-wide uppercase">
                <span className="h-2 w-2 rounded-full bg-brand-green animate-pulse" />
                Jeshma Corporate Profile
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
                Our Commitment to Quality Healthcare
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
                Discover the principles, sourcing alliances, and clinical standards that establish Jeshma Pharmaceuticals as a premier corporate healthcare brand.
              </p>
            </div>

            {/* Right Content - Glowing Glassmorphic Medallion */}
            <div className="hidden lg:col-span-4 lg:flex justify-end relative">
              <div className="relative w-72 h-72 flex items-center justify-center overflow-visible">
                {/* Spinning decorative orbits */}
                <div className="absolute inset-4 rounded-full border border-dashed border-brand-green/30 animate-spin-slow" />
                <div className="absolute inset-10 rounded-full border border-dashed border-brand-blue/20 animate-spin-reverse-slow" />
                <div className="absolute w-40 h-40 rounded-full bg-brand-green/10 blur-2xl animate-pulse" />
                
                {/* Medallion */}
                <div className="relative w-44 h-44 rounded-3xl bg-slate-900/60 border border-slate-700/60 flex flex-col items-center justify-center p-6 shadow-2xl backdrop-blur-md animate-float">
                  <div className="absolute inset-0 bg-gradient-to-tr from-brand-green/15 via-transparent to-brand-blue/15 rounded-3xl" />
                  <div className="rounded-2xl bg-gradient-to-br from-brand-green/20 to-brand-green/30 p-4 text-brand-green border border-brand-green/20 shadow-inner">
                    <Award className="h-9 w-9" />
                  </div>
                  <span className="text-[10px] font-extrabold tracking-[0.2em] text-slate-300 uppercase mt-4 select-none">
                    WHO-GMP Sourced
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Core Profile Narratives */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-green block">
              Corporate History
            </span>
            <h2 className="text-3xl font-display font-bold text-brand-dark tracking-tight leading-tight">
              Scaling Trust and Clinical Excellence
            </h2>
            <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
              <p>
                Founded as a dedicated corporate pharmaceutical enterprise, <strong>Jeshma Pharmaceuticals Pvt. Ltd.</strong> was built to bridge the gap between high-potency research-driven molecules and robust, ethical distribution grids. Our journey began with a focus on specialized Liver Care formulations and quickly scaled to serve diverse therapeutic segments.
              </p>
              <p>
                Today, our brand represents reliability for thousands of medical stockists, institutional buyers, healthcare clinics, and regional distribution partners. We don't just supply medicine; we build comprehensive B2B pipelines that guarantee batch purity, secure packaging, transparent invoicing, and prompt regional logistics.
              </p>
              <p>
                By allying with high-capacity WHO-GMP and ISO certified manufacturing setups, we secure enterprise-grade scalability without compromising on the custom oversight that distinguishes our medical collections.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden bg-slate-900/10 p-8 border border-slate-200/80 bg-white shadow-lg space-y-6">
              
              <div className="absolute inset-0 bg-gradient-to-br from-brand-green/5 to-brand-blue/5 opacity-50" />
              
              <div className="relative space-y-4">
                <span className="text-[10px] font-bold text-brand-blue uppercase tracking-widest block">
                  Regulatory Compliance Assurance
                </span>
                <h3 className="text-xl font-display font-bold text-brand-dark leading-snug">
                  Uncompromising Compliance Controls
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Our quality team operates under strict compliance regimes. Each product catalog addition—from tablets to lyophilized injectables—comes backed by meticulous certification profiles:
                </p>
                
                <ul className="space-y-3 pt-2 text-xs text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <span className="h-5 w-5 rounded-full bg-emerald-50 text-brand-green flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">✓</span>
                    <span><strong>WHO-GMP Standards:</strong> Sourced strictly from manufacturing plants audited for standard operating conditions.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="h-5 w-5 rounded-full bg-emerald-50 text-brand-green flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">✓</span>
                    <span><strong>ISO 9001:2015 Verification:</strong> Corporate management and trade processing adhere to international process benchmarks.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="h-5 w-5 rounded-full bg-emerald-50 text-brand-green flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">✓</span>
                    <span><strong>Alu-Alu Cold-Sealed Packaging:</strong> Shielded against relative humidity, temperature swings, and sunlight degradation.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Vision & Mission Pillars */}
      <section className="bg-white border-y border-slate-100 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            
            {/* Mission Panel */}
            <div className="rounded-xl bg-slate-50 p-8 sm:p-10 border border-slate-100 flex flex-col space-y-4">
              <div className="rounded-lg bg-white p-3 shadow-sm border border-slate-100 w-fit text-brand-green">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-display font-bold text-brand-dark">
                Our Corporate Mission
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                To formulate, source, and distribute high-efficacy, premium pharmaceutical formulations that address diverse therapeutic demands. We aim to empower healthcare specialists and trading partners by supplying them with clinically safe, cost-efficient, and ethically manufactured products that contribute to systemic human recovery and wellness.
              </p>
            </div>

            {/* Vision Panel */}
            <div className="rounded-xl bg-slate-50 p-8 sm:p-10 border border-slate-100 flex flex-col space-y-4">
              <div className="rounded-lg bg-white p-3 shadow-sm border border-slate-100 w-fit text-brand-blue">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-display font-bold text-brand-dark">
                Our Long-Term Vision
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                To become a premier healthcare benchmark globally, recognized for high-standard chemical compositions, robust commercial partner networks, and unwavering business integrity. We seek to continuously expand our therapeutic catalog with next-generation bioavailable formulations like CALQIN-K27 and enter emerging clinical fields to make wellness globally accessible.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Corporate Values */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-green block">
            Core Beliefs
          </span>
          <h2 className="text-3xl font-display font-bold text-brand-dark tracking-tight mt-2">
            The Values that Shape Jeshma
          </h2>
          <p className="text-sm text-slate-500 mt-3">
            Every molecule researched and contract authorized is guided by our fundamental corporate standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v, idx) => (
            <div 
              key={idx} 
              className="rounded-xl border border-slate-100 bg-white p-6 sm:p-8 hover:shadow-lg transition-shadow flex flex-col space-y-4"
            >
              <div className="rounded-lg bg-slate-50 p-3 border border-slate-100 inline-block w-fit">
                {v.icon}
              </div>
              <h3 className="text-base font-bold text-slate-900">
                {v.label}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Production Alliances Block */}
      <section className="bg-slate-900 text-white py-20 border-t border-slate-800">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="rounded-full bg-brand-green/20 text-brand-green p-3 border border-brand-green/30 w-fit mx-auto">
            <Factory className="h-8 w-8" />
          </div>
          <h2 className="text-3xl font-display font-bold text-white tracking-tight">
            Strategic Manufacturing Partnerships
          </h2>
          <p className="text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed font-medium">
            By collaborating with specialized, fully audited GMP-compliant manufacturing units in major pharma zones, we ensure robust stock availabilities and seamless scalable outputs. This distributed manufacturing architecture guarantees that every specialized product is formulated by experts in that specific dosing system.
          </p>
          <div className="flex flex-wrap justify-center gap-6 pt-4 text-xs font-bold uppercase tracking-wider text-slate-400">
            <span className="border border-slate-800 px-4 py-2 rounded bg-slate-950/40">Liquid & Syrup Experts</span>
            <span className="border border-slate-800 px-4 py-2 rounded bg-slate-950/40">Softgel & Capsule Specialists</span>
            <span className="border border-slate-800 px-4 py-2 rounded bg-slate-950/40">Intravenous & Ampoule Lines</span>
          </div>
        </div>
      </section>

    </div>
  );
}
