import React from 'react';
import { ShieldCheck, Award, Microscope, ClipboardCheck, Sparkles, AlertCircle, Heart } from 'lucide-react';

export default function QualityCompliance() {
  const steps = [
    {
      num: "01",
      title: "API Material Sourcing",
      desc: "Raw active pharmaceutical ingredients (APIs) and chemical excipients are strictly sourced from licensed, DMF-filed suppliers. Every ingredient undergoes pre-sampling."
    },
    {
      num: "02",
      title: "Material Clearance (QC)",
      desc: "Our quality control team runs physical chemical tests, moisture tests, heavy metal analyses, and particle size measurements to clear materials for blending."
    },
    {
      num: "03",
      title: "In-Process Supervision",
      desc: "During formulation—whether tablet compression, liquid filling, or softgel sealing—online inspectors run hourly checks on weight uniformities, hardness indices, and leaks."
    },
    {
      num: "04",
      title: "Finished Batch Sampling",
      desc: "Post-packing, random finished boxes are selected for micro-biological assays, dissolution velocities, disintegration profiles, and active assay calibrations."
    },
    {
      num: "05",
      title: "Humidity Control Storage",
      desc: "Every package is transferred to moisture-shielded, temperature-regulated warehouses, preserving active chemical potency against climatic degradation."
    }
  ];

  const standards = [
    {
      icon: <Award className="h-6 w-6 text-brand-green" />,
      title: "WHO-GMP Sourcing Checks",
      desc: "We exclusively contract manufacturing sites with operational WHO-GMP certifications, matching our workflows with standard sanitization and instrumentation requirements."
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-brand-blue" />,
      title: "ISO 9001:2015 Protocol",
      desc: "Every step in our commercial trade processes, vendor assessments, invoicing, batch records, and logistics follows strict ISO quality management methodologies."
    },
    {
      icon: <Microscope className="h-6 w-6 text-brand-red" />,
      title: "Advanced Chromatographic Checks",
      desc: "Our manufacturing allies use high-end analytical setups, including High-Performance Liquid Chromatography (HPLC) and gas chromatographies, to verify molecule purities."
    }
  ];

  return (
    <div className="w-full bg-slate-50">
      
      {/* 1. Page Header */}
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
                Quality Assurance Protocol
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
                Quality, Compliance & Excellence
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
                Jeshma Pharmaceuticals operates under strict quality guidelines. We maintain comprehensive audit trails to guarantee chemical integrity across all therapeutic segments.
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
                    <Microscope className="h-9 w-9" />
                  </div>
                  <span className="text-[10px] font-extrabold tracking-[0.2em] text-slate-300 uppercase mt-4 select-none">
                    HPLC Audited
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Visual Quality Standards Grids */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-green block">
            Adherence Benchmarks
          </span>
          <h2 className="text-3xl font-display font-bold text-brand-dark tracking-tight mt-1">
            Global Compliance Benchmarks
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Every product addition under the Jeshma brand is cleared strictly under standard regulatory validations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {standards.map((s, idx) => (
            <div key={idx} className="rounded-xl border border-slate-100 bg-white p-6 sm:p-8 hover:shadow-lg transition-shadow flex flex-col space-y-4 text-left">
              <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-100 w-fit text-brand-green">
                {s.icon}
              </div>
              <h3 className="text-base font-bold text-slate-900">{s.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. The Interactive QC Flow Pipeline (Timeline) */}
      <section className="bg-white border-y border-slate-100 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-green block">
              Audit Pipeline
            </span>
            <h2 className="text-3xl font-display font-bold text-brand-dark tracking-tight mt-1">
              End-to-End Quality Workflow
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              From chemical inputs sifting to moisture-locked packing, explore how we supervise every batch stage.
            </p>
          </div>

          {/* Horizontal / Vertical Pipeline timeline */}
          <div className="relative mx-auto max-w-3xl space-y-8 before:absolute before:left-6 before:top-4 before:h-[95%] before:w-0.5 before:bg-slate-200">
            {steps.map((step, idx) => (
              <div key={idx} className="relative pl-12 sm:pl-16 group">
                {/* Timeline node */}
                <div className="absolute left-0 top-0.5 h-12 w-12 rounded-full border border-slate-200 bg-white text-slate-400 group-hover:bg-brand-green group-hover:text-white group-hover:border-brand-green flex items-center justify-center font-display font-bold text-sm shadow-sm transition-all duration-300">
                  {step.num}
                </div>
                
                {/* Step content card */}
                <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-6 group-hover:bg-white group-hover:shadow-md transition-all duration-300 text-left">
                  <h4 className="text-sm font-bold text-slate-950">{step.title}</h4>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. Strict Packaging Integrity Block */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-green block">
              Shielding Purity
            </span>
            <h2 className="text-3xl font-display font-bold text-brand-dark tracking-tight leading-tight">
              Packaging Integrity & Stability
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed text-justify">
              Medicines are active chemical structures sensitive to high relative humidities and temperature fluxes. At Jeshma, we strictly reject cheap plastic blister arrays for sensitive oral molecules.
            </p>
            <p className="text-xs text-slate-600 leading-relaxed text-justify">
              Instead, we enforce premium <strong>Alu-Alu blister packaging</strong> that sandwiches tablets and softgels between layers of cold-formed aluminum, shielding the dosage from direct sunlight, environmental oxygen, and micro-moistures. This guarantees that chemical potencies are fully preserved right up to their official expiration dates.
            </p>
          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 shadow-sm text-left">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Quality Control Laboratory Checklist</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-600">
              <div className="flex items-center gap-2.5">
                <ClipboardCheck className="h-4.5 w-4.5 text-brand-green shrink-0" />
                <span>Purity test checks of raw API active compounds</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ClipboardCheck className="h-4.5 w-4.5 text-brand-green shrink-0" />
                <span>Micro-biological checks on sterile injectables</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ClipboardCheck className="h-4.5 w-4.5 text-brand-green shrink-0" />
                <span>Tablet disintegration and solubility tests</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ClipboardCheck className="h-4.5 w-4.5 text-brand-green shrink-0" />
                <span>Stability chambers testing under relative humidity</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ClipboardCheck className="h-4.5 w-4.5 text-brand-green shrink-0" />
                <span>Leakage check testing for liquid poly bottles</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ClipboardCheck className="h-4.5 w-4.5 text-brand-green shrink-0" />
                <span>Toxicological assessments of materials</span>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
