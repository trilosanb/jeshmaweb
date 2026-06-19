import React, { useState } from 'react';
import { BookOpen, Calendar, Clock, User, ArrowLeft, Search, ArrowRight, Layers } from 'lucide-react';

export default function HealthInsights() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [readingArticle, setReadingArticle] = useState(null);

  const categories = ["All", "Liver Health", "Gastro Care", "Bone Health", "Antibiotics", "Industry Trends"];

  const articles = [
    {
      id: "liver-health-silymarin",
      title: "The Biochemistry of Liver Regeneration: L-Ornithine & Silymarin",
      category: "Liver Health",
      date: "May 18, 2026",
      readTime: "6 min read",
      author: "Dr. Sandeep Phukan (MD, Hepatology Advisor)",
      excerpt: "Explore how L-Ornithine L-Aspartate boosts the urea cycle to clear systemic toxic ammonia while Silymarin stabilizes liver hepatocyte cell membranes.",
      introduction: "The liver is our body's primary metabolic factory and natural filter. Chronic toxic loads, fatty infiltration, or alcohol consumption can severely damage liver tissue. Modern clinical gastroenterology relies on key synergistic compounds to accelerate hepatocyte healing.",
      content: [
        "L-Ornithine L-Aspartate (LOLA) acts as a critical substrate for the synthesis of urea and glutamine. By feeding the urea cycle inside hepatocytes, LOLA rapidly accelerates the detoxification of toxic ammonia, reducing systemic encephalopathic loads and relieving metabolic strain on the liver.",
        "Silymarin (extracted from Silybum marianum / Milk Thistle) serves as a potent cellular antioxidant. It stabilizes the outer lipid bilayer of hepatocytes, preventing drug or lipid toxins from entering the cell. Furthermore, it stimulates ribosomal RNA synthesis, accelerating the natural replacement of damaged liver tissues.",
        "When combined with Tricholine Citrate (which prevents lipid accumulation and fatty liver changes) and energetic Vitamin B-Complex factors, these molecules form a powerful clinical shield. This multi-nutrient approach is central to advanced therapeutic syrups like Mailiv 7G, driving hepatic regeneration and metabolic comfort."
      ],
      conclusion: "Prescribing high-bioavailability LOLA + Silymarin formulations offers clinical support for sluggish liver, chronic hepatitis, fatty infiltration (NAFLD), and recovery after acute drug-induced liver injuries."
    },
    {
      id: "gerd-ppi-reflux",
      title: "Managing GERD: Dual-Action Proton Pump Inhibitors & Prokinetics",
      category: "Gastro Care",
      date: "May 10, 2026",
      readTime: "5 min read",
      author: "Dr. R. K. Baruah (DM, Gastroenterology)",
      excerpt: "Analyze why combining sustained-release Domperidone with Rabeprazole or Pantoprazole delivers superior mucosal healing for erosive GERD.",
      introduction: "Gastroesophageal Reflux Disease (GERD) is a widespread digestive disorder characterized by the backflow of harsh gastric acids into the vulnerable esophageal lining, leading to retrosternal heartburn, erosive esophagitis, and persistent nausea.",
      content: [
        "Traditional therapies relying solely on acid suppression often fail to address the physiological cause of acid reflux: a weak Lower Esophageal Sphincter (LES) and delayed gastric clearing times. This is why dual-action PPI + Prokinetic systems represent a clinical breakthrough.",
        "Rabeprazole Sodium acts instantly by blocking the active H+/K+-ATPase proton pumps within the stomach wall, suppressing acid production at the root. Domperidone acts as a systemic dopamine receptor antagonist, increasing esophageal sphincter pressure and accelerating stomach emptying.",
        "By combining sustained-release (SR) Domperidone (which releases active molecules steadily over 24 hours) with fast-acting Rabeprazole (as in GASLEZ-D) or Pantoprazole (as in PANTOJESH-DSR), physicians achieve rapid mucosal restoration, gastric emptying, and immediate relief from acid-induced nausea."
      ],
      conclusion: "Incorporating dual-action, sustained-release capsules on an empty stomach in the morning remains the clinical benchmark for chronic reflux, duodenal ulcers, and severe hyperacidity."
    },
    {
      id: "calcium-k27-osteoporosis",
      title: "Calcium Deposition Pathways: The Vital Role of Vitamin K2-7",
      category: "Bone Health",
      date: "April 28, 2026",
      readTime: "7 min read",
      author: "Dr. Neil Kamal (MS, Orthopedics)",
      excerpt: "Learn how Vitamin K2-7 redirects calcium directly into bone matrices, preventing dangerous calcium calcifications in arterial blood vessels.",
      introduction: "Calcium supplementation is a standard therapy for osteoporosis, osteomalacia, and post-menopausal bone density loss. However, prescribing elemental calcium in isolation presents hidden cardiovascular risks.",
      content: [
        "Without proper biochemical guides, absorbed calcium can build up inside vascular walls and soft tissues, leading to arterial hardening (atherosclerosis) and increasing cardiac risks. Vitamin K2-7 acts as a cellular guide that directs calcium to its correct physiological destination.",
        "Vitamin K2-7 activates osteocalcin, a protein that binds calcium directly to the bone mineral matrix. Simultaneously, it activates Matrix Gla Protein (MGP), which inhibits calcium deposition inside arterial walls, protecting cardiovascular elasticities.",
        "To achieve maximum bone density recovery, Vitamin K2-7 must be synergized with Calcitriol (active D3 for intestinal calcium absorption), along with vital bone matrix synthesis agents like Zinc and Magnesium. Furthermore, adding neuropathy shields like Mecobalamin (B12) and L-Methylfolate (as formulated in CALQIN-K27) provides complete osteo-neuropathic support."
      ],
      conclusion: "Modern orthopedic standards emphasize synergistic bone formulas (including Calcitriol + Calcium Carbonate + Vitamin K2-7) over simple calcium salts to safeguard cardiac structures while maximizing bone density."
    },
    {
      id: "antibiotic-resistance-lb",
      title: "Shielding Gut Flora: The Role of Probiotics in Antibiotic Therapies",
      category: "Antibiotics",
      date: "April 15, 2026",
      readTime: "5 min read",
      author: "Dr. Priya Das (Consultant Pediatrician)",
      excerpt: "Review how formulating Lactic Acid Bacillus alongside strong Co-Amoxiclav and Cefixime regimens prevents diarrhea and safeguards digestive comfort.",
      introduction: "Broad-spectrum antibiotics like Amoxycillin-Clavulanate and Cefixime are vital tools for treating bacterial respiratory tract infections, tonsillitis, and typhoid fever. However, their bactericidal action often damages our natural gut microbiome.",
      content: [
        "Oral antibiotics eliminate both pathogens and beneficial intestinal microflora, leading to gut dysbiosis, abdominal bloating, mucosal yeast infections, and antibiotic-associated diarrhea (AAD) in up to 30% of patients.",
        "Lactic Acid Bacillus (LB) is a probiotic that survives acidic stomach juices to reach the digestive tract, where it produces lactic acid. This maintains a healthy gut pH, prevents pathogens from taking root, and preserves digestive balance during antibiotic therapy.",
        "Formulating Lactic Acid Bacillus spores directly inside antibiotic tablet systems (such as AMOXYJESH 625-LB and CEFIJESH-200 LB) protects gut flora from the start, improving patient comfort, digestion, and compliance."
      ],
      conclusion: "Prescribing probiotic-enriched antibiotics represents a modern standard of care that eliminates bacterial infections while preserving gastrointestinal health."
    }
  ];

  // Filter articles by category and search queries
  const filteredArticles = articles.filter(art => {
    const matchesCategory = selectedCategory === "All" || art.category === selectedCategory;
    const matchesSearch = 
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      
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
                Medical Center
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
                Health Insights & Research
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
                Explore peer-reviewed, medically drafted educational columns covering hepatology advances, gastroesophageal health, osteopathic bone pathways, and industry trends.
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
                    <BookOpen className="h-9 w-9" />
                  </div>
                  <span className="text-[10px] font-extrabold tracking-[0.2em] text-slate-300 uppercase mt-4 select-none">
                    Scientific Desk
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Reading View / Article details overlay */}
      {readingArticle ? (
        <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 animate-fade-in">
          
          <button
            onClick={() => setReadingArticle(null)}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-brand-green transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Articles
          </button>

          <div className="bg-white rounded-2xl border border-slate-100 p-6 sm:p-10 shadow-sm space-y-6 text-left">
            
            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-semibold border-b border-slate-100 pb-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 uppercase tracking-wide">
                {readingArticle.category}
              </span>
              <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {readingArticle.date}</span>
              <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {readingArticle.readTime}</span>
            </div>

            {/* Title */}
            <h2 className="text-2xl sm:text-3.5xl font-display font-bold text-brand-dark tracking-tight leading-tight">
              {readingArticle.title}
            </h2>

            {/* Author */}
            <div className="flex items-center gap-2.5 bg-slate-50 rounded-lg p-3 border border-slate-100 w-fit text-xs font-semibold text-slate-600">
              <User className="h-4 w-4 text-brand-green" />
              <span>Drafted By: <strong>{readingArticle.author}</strong></span>
            </div>

            {/* Excerpt panel */}
            <p className="text-sm font-semibold text-slate-800 leading-relaxed border-l-4 border-brand-green pl-4 italic bg-emerald-50/20 py-2 rounded-r">
              {readingArticle.excerpt}
            </p>

            {/* Intro */}
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify">
              {readingArticle.introduction}
            </p>

            {/* Core Body sections */}
            <div className="space-y-4 pt-2">
              {readingArticle.content.map((p, idx) => (
                <p key={idx} className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify">
                  {p}
                </p>
              ))}
            </div>

            {/* Conclusion */}
            <div className="pt-4 border-t border-slate-100 space-y-2">
              <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400">Clinical Takeaway</h5>
              <p className="text-xs text-slate-600 leading-relaxed font-medium bg-slate-50 p-4 rounded-xl border border-slate-100">
                {readingArticle.conclusion}
              </p>
            </div>

          </div>
        </section>
      ) : (
        /* 3. Main blog index view */
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          
          {/* Filtering & Searching Controls */}
          <div className="flex flex-col lg:flex-row gap-4 justify-between items-center bg-white rounded-xl p-4 border border-slate-100 shadow-sm mb-8">
            {/* Search */}
            <div className="relative w-full lg:max-w-md">
              <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles by title or keyword..."
                className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-4 text-sm outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green bg-slate-50/50 focus:bg-white transition-all"
              />
            </div>
            
            {/* Category tabs */}
            <div className="flex flex-wrap gap-1.5 w-full lg:w-auto overflow-x-auto py-1">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg border tracking-wide whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? 'bg-slate-900 border-slate-900 text-white font-bold'
                      : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Layout list */}
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredArticles.map((art) => (
                <div 
                  key={art.id}
                  className="rounded-xl border border-slate-100 bg-white p-6 sm:p-8 hover:shadow-lg transition-shadow text-left flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Category label */}
                    <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                      <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-[9px] font-extrabold text-slate-500">
                        {art.category}
                      </span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {art.readTime}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg sm:text-xl font-display font-bold text-slate-950 hover:text-brand-green transition-colors leading-snug line-clamp-2">
                      {art.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                      {art.excerpt}
                    </p>
                  </div>

                  {/* Read Trigger */}
                  <div className="flex items-center justify-between pt-6 border-t border-slate-50 mt-6">
                    <span className="text-[10px] font-semibold text-slate-400">
                      Drafted by medical advisors
                    </span>
                    
                    <button
                      onClick={() => {
                        setReadingArticle(art);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-brand-green hover:text-brand-greenDark group"
                    >
                      Read Full Article
                      <ArrowRight className="h-4.5 w-4.5 transform group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center rounded-xl bg-white border border-slate-100 p-8 shadow-sm">
              <BookOpen className="h-12 w-12 text-slate-300 mb-4 animate-pulse" />
              <h3 className="text-lg font-display font-bold text-brand-dark">No Articles Found</h3>
              <p className="text-xs text-slate-500 mt-2">
                We could not find any insights matching your active selection. Reset search filters to explore.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="mt-6 rounded-lg bg-slate-900 hover:bg-slate-800 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all"
              >
                Reset Filter Settings
              </button>
            </div>
          )}

        </section>
      )}

    </div>
  );
}
