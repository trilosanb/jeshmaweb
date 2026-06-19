import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Award, ShieldCheck, Truck, Sparkles, HeartHandshake, ChevronRight, Layers, Pill, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import ScrollReveal from '../components/ScrollReveal';
import BiotechSynthesis from '../components/BiotechSynthesis';

export default function Home({ onOpenInquiry }) {
  const navigate = useNavigate();
  
  // Highlight a few key formulations on the home page
  const featuredProductIds = ['calqin-k27', 'gaslez-d', 'mailiv-7g-syrup', 'amoxyjesh-625-lb'];
  const featuredProducts = products.filter(p => featuredProductIds.includes(p.id));

  const whyChooseUs = [
    {
      icon: <ShieldCheck className="h-6 w-6 text-brand-green" />,
      title: "Quality Assurance",
      description: "Rigorous analytical testing of active ingredients, strict micro-biological assays, and stability tests under specialized conditions."
    },
    {
      icon: <Award className="h-6 w-6 text-brand-blue" />,
      title: "Production Partnerships",
      description: "Partnering with state-of-the-art WHO-GMP and ISO 9001:2015 certified production units ensuring flawless chemical purity."
    },
    {
      icon: <Truck className="h-6 w-6 text-brand-red" />,
      title: "Reliable Distribution Network",
      description: "Secure, moisture-controlled logistics pipeline guaranteeing prompt deliveries to stockists, distributors, and hospitals."
    },
    {
      icon: <Sparkles className="h-6 w-6 text-brand-green" />,
      title: "Ethical Business Practices",
      description: "Transparent B2B dealings, exclusive territory agreements, robust promotional backings, and fair price parameters."
    },
    {
      icon: <HeartHandshake className="h-6 w-6 text-brand-blue" />,
      title: "Healthcare Commitment",
      description: "Formulating premium drug systems that answer complex clinical requirements and elevate human health indices."
    }
  ];

  const categories = [
    { name: "Hepatoprotective", count: 1, icon: "🧪", desc: "Premium liver and hepatic correctives" },
    { name: "Gastro", count: 2, icon: "🌀", desc: "Active proton pump acid regulators" },
    { name: "Antibiotic", count: 2, icon: "💊", desc: "Broad-spectrum bacterial combatants" },
    { name: "Nutraceutical / Antioxidant", count: 1, icon: "🥗", desc: "General vitality & anti-oxidative shields" },
    { name: "Hematinic", count: 1, icon: "🩸", desc: "Iron-boosting hemopoietic systems" },
    { name: "Analgesic / NSAID", count: 1, icon: "⚡", desc: "High-solubility acute pain relievers" },
    { name: "Antifungal", count: 1, icon: "🛡️", desc: "Systemic triazole dermatophyte combatants" },
    { name: "Calcium / Bone Health / Nutraceutical", count: 1, icon: "🦴", desc: "Synergistic osteo-neuropathic matrices" }
  ];

  const handleCategoryClick = (catName) => {
    navigate(`/products?category=${encodeURIComponent(catName)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-slate-50">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-brand-dark to-slate-950 px-4 py-20 sm:px-6 lg:px-8 text-white">
        {/* Visual schematic backdrops */}
        <div className="absolute inset-0 bg-[radial-gradient(#24a148_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />
        <div className="absolute -right-32 -top-32 w-[500px] h-[500px] rounded-full bg-brand-green/10 blur-[120px] animate-pulse-glow" />
        <div className="absolute -left-32 -bottom-32 w-[500px] h-[500px] rounded-full bg-brand-blue/10 blur-[120px] animate-pulse-glow-delayed" />
        <div className="absolute left-1/3 top-1/4 w-80 h-80 rounded-full bg-emerald-500/5 blur-[100px] animate-float" />
        
        <div className="relative mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left animate-slide-up">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-green/15 border border-brand-green/30 px-3.5 py-1 text-xs font-bold text-brand-green tracking-wide uppercase">
                <span className="h-2 w-2 rounded-full bg-brand-green animate-pulse" />
                ISO 9001:2015 & WHO-GMP Standards Portfolio
              </span>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight leading-[1.1] font-extrabold">
                Advancing Healthcare with <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green via-brand-blueLight to-emerald-400">Trusted</span> Pharmaceutical Solutions
              </h1>
              
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-medium">
                Jeshma Pharmaceuticals is a leading corporate pharmaceutical enterprise focused on marketing, distributing, and branding high-potency medical formulations for commercial stockists, healthcare systems, and distribution partners.
              </p>
              
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/products"
                  className="rounded-lg bg-brand-green hover:bg-brand-greenDark px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-green-950/20 hover:shadow-xl hover:shadow-green-900/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  Explore Products
                </Link>
                <button
                  onClick={() => onOpenInquiry()}
                  className="rounded-lg border border-slate-700 hover:border-slate-500 bg-slate-900/60 hover:bg-slate-900 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-slate-200 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  Partner With Us
                </button>
              </div>
            </div>
            
            {/* Hero Right Visual Column - Custom composed Biotech Synthesis Animation */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end mt-12 lg:mt-0 relative animate-fade-in scale-[0.8] xs:scale-[0.9] sm:scale-100 origin-center transition-transform" style={{ animationDelay: '0.2s' }}>
              <BiotechSynthesis />
            </div>

          </div>
        </div>
      </section>

      {/* 2. Corporate Introduction */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <ScrollReveal direction="left" className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-green block">
              Who We Are
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-dark tracking-tight leading-tight">
              A Scalable, Trust-Driven Corporate Healthcare Presence
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed pt-2">
              Jeshma Pharmaceuticals Pvt. Ltd. was founded with the cornerstone values of quality assurance, business honesty, and clinical efficiency. We build premium medicines across critical niches, equipping channel partners with strong partnership opportunities and hospitals with high-efficacy drug matrices.
            </p>
            <div className="pt-4">
              <Link 
                to="/about"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-green hover:text-brand-greenDark transition-colors group"
              >
                Read Corporate Story
                <ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </ScrollReveal>

          {/* Quick Statistics Banner */}
          <ScrollReveal direction="right" className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-6">
            <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm text-center">
              <p className="text-4xl font-display font-extrabold text-brand-green">12+</p>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-2">Active Molecules</p>
              <p className="text-[10px] text-slate-400 mt-1">Specialized drug systems</p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm text-center">
              <p className="text-4xl font-display font-extrabold text-brand-blue">100%</p>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-2">WHO-GMP Sourced</p>
              <p className="text-[10px] text-slate-400 mt-1">Guaranteed purity standards</p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm text-center col-span-2 md:col-span-1">
              <p className="text-4xl font-display font-extrabold text-brand-red">99.9%</p>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-2">Logistics Accuracy</p>
              <p className="text-[10px] text-slate-400 mt-1">Moisture-controlled delivery</p>
            </div>
          </ScrollReveal>

        </div>
      </section>

      {/* 3. Why Choose Jeshma Pharmaceuticals */}
      <section className="bg-white border-y border-slate-100 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-green block">
              Core Strengths
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-dark tracking-tight mt-2">
              Why Choose Jeshma Pharmaceuticals
            </h2>
            <p className="text-sm text-slate-500 mt-3">
              We separate ourselves through rigorous adherence to clinical protocols, strong B2B support architectures, and verified packaging standards.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, idx) => (
              <ScrollReveal 
                key={idx} 
                direction="up" 
                delay={idx * 0.1}
                className="flex"
              >
                <div 
                  className="rounded-xl border border-slate-100 hover:border-slate-200/80 bg-slate-50 p-6 sm:p-8 hover:bg-white shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col space-y-4 w-full"
                >
                  <div className="rounded-lg bg-white p-3 shadow-sm border border-slate-100 inline-block w-fit">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-display font-bold text-brand-dark">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed flex-1">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Therapeutic Segment Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-green block">
            Product Categories
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-dark tracking-tight mt-2">
            Diverse Therapeutic Portfolios
          </h2>
          <p className="text-sm text-slate-500 mt-3">
            Explore our specialized categories, each formulated to address distinct anatomical and physical requirements under strict drug safety guidelines.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <ScrollReveal 
              key={idx} 
              direction="up" 
              delay={idx * 0.08}
              className="flex"
            >
              <div
                onClick={() => handleCategoryClick(cat.name)}
                className="group cursor-pointer rounded-xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-xl hover:border-brand-green/30 transition-all duration-300 flex flex-col justify-between w-full"
              >
                <div className="space-y-4">
                  <span className="text-3xl filter saturate-75 group-hover:scale-110 group-hover:saturate-100 block transition-all w-fit">
                    {cat.icon}
                  </span>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 group-hover:text-brand-green transition-colors">
                      {cat.name}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1">
                      {cat.desc}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-slate-50 pt-4 mt-6">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    {cat.count} Active Formulations
                  </span>
                  <span className="rounded-full bg-slate-50 p-1 text-slate-400 group-hover:bg-brand-green/10 group-hover:text-brand-green transition-colors">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 5. Featured Products Section */}
      <section className="bg-white border-y border-slate-100 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" className="flex flex-col md:flex-row items-center justify-between mb-12 gap-4 text-center md:text-left">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-green block">
                Scientific Excellence
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-dark tracking-tight mt-1">
                Featured Formulations
              </h2>
            </div>
            <Link 
              to="/products"
              className="rounded-lg border border-slate-200 hover:bg-slate-50 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-700 transition-colors shadow-sm"
            >
              View Full Catalog ({products.length})
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, idx) => (
              <ScrollReveal 
                key={product.id} 
                direction="up" 
                delay={idx * 0.1}
                className="flex"
              >
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onEnquire={onOpenInquiry}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. High-end Strategic Partnership CTA */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 overflow-hidden">
        <ScrollReveal direction="up" duration={1.1}>
          <div className="relative rounded-2xl overflow-hidden bg-slate-900 p-8 sm:p-12 lg:p-16 text-white shadow-2xl">
            
            {/* Background graphics */}
            <div className="absolute inset-0 bg-[radial-gradient(#24a148_1px,transparent_1px)] [background-size:20px_20px] opacity-10" />
            <div className="absolute right-0 top-0 w-80 h-80 rounded-full bg-brand-green/10 blur-3xl" />
            <div className="absolute left-0 bottom-0 w-80 h-80 rounded-full bg-brand-blue/10 blur-3xl" />
            
            <div className="relative max-w-3xl space-y-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366]/10 border border-[#25D366]/30 px-3 py-0.5 text-[10px] font-bold text-[#25D366] uppercase tracking-wide">
                Distribution & Partnerships Open
              </span>
              
              <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-white leading-tight">
                Authorize Exclusive Distribution Rights for Your Territory
              </h2>
              
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-medium">
                We supply our distribution partners with exclusive territory rights, comprehensive visual aids, medical glossy folders, product brochures, promotional tools, and guaranteed timely shipments of newly certified batches.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-4">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-brand-green shrink-0" />
                  <span>Monopoly Rights & Marketing Visual Aids Sourced</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-brand-green shrink-0" />
                  <span>100% Tax Compliant Alu-Alu Sealed Packs</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-brand-green shrink-0" />
                  <span>Low Minimum Order Quantities (MOQ)</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-brand-green shrink-0" />
                  <span>Continuous R&D Batch Replenishments</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => onOpenInquiry()}
                  className="rounded-lg bg-brand-green hover:bg-brand-greenDark px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-green-950/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  Apply for Partnership
                </button>
                <a
                  href="https://wa.me/918638327240?text=Hello%20Jeshma%20Pharmaceuticals,%20I%20want%20to%20apply%20for%20distributorship/partnership%20opportunities."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-700 bg-slate-800/80 hover:bg-slate-800 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-200 transition-all flex items-center gap-2 hover:scale-[1.02]"
                >
                  WhatsApp Inquiry
                </a>
              </div>

            </div>
          </div>
        </ScrollReveal>
      </section>

    </div>
  );
}
