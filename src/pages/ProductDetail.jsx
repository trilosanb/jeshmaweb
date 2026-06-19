import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, CheckCircle2, ShieldAlert, Award, FileText, Activity } from 'lucide-react';
import { products } from '../data/products';

export default function ProductDetail({ onOpenInquiry }) {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find target product from database
  const product = products.find(p => p.id === id);

  const productImages = product && product.images 
    ? (typeof product.images === 'string' ? [product.images] : product.images) 
    : [];
  const hasImages = productImages.length > 0;

  const [activeImageIndex, setActiveImageIndex] = React.useState(0);

  React.useEffect(() => {
    setActiveImageIndex(0);
  }, [id]);

  // Fallback if product is not found
  if (!product) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <ShieldAlert className="h-14 w-14 text-brand-red mx-auto mb-4" />
        <h2 className="text-2xl font-display font-bold text-brand-dark">Formulation Not Found</h2>
        <p className="text-xs text-slate-500 mt-2">
          The requested pharmaceutical formulation is not registered in our corporate database.
        </p>
        <Link 
          to="/products"
          className="mt-6 inline-flex items-center gap-1.5 rounded-lg bg-brand-green hover:bg-brand-greenDark px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all shadow"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Therapeutic Catalog
        </Link>
      </div>
    );
  }

  const getCategoryColor = (category) => {
    switch (category) {
      case "Liver Care / Nutraceutical": return "text-emerald-600 bg-emerald-50 border-emerald-100";
      case "Hepatoprotective": return "text-green-600 bg-green-50 border-green-100";
      case "Gastro": return "text-cyan-600 bg-cyan-50 border-cyan-100";
      case "Hematinic": return "text-red-600 bg-red-50 border-red-100";
      case "Analgesic / NSAID": return "text-amber-600 bg-amber-50 border-amber-100";
      case "Nutraceutical / Antioxidant": return "text-indigo-600 bg-indigo-50 border-indigo-100";
      case "Gastro Injectable": return "text-teal-600 bg-teal-50 border-teal-100";
      case "Antifungal": return "text-pink-600 bg-pink-50 border-pink-100";
      case "Antibiotic": return "text-purple-600 bg-purple-50 border-purple-100";
      case "Calcium / Bone Health / Nutraceutical": return "text-violet-600 bg-violet-50 border-violet-100";
      default: return "text-slate-600 bg-slate-50 border-slate-100";
    }
  };

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-20">
      
      {/* Breadcrumb navigation */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Link 
          to="/products"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-brand-green transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Catalog
        </Link>
      </div>

      {/* Main product representation */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Column 1: Presentation & Mockup Graphic Zone */}
          <div className="lg:col-span-5 space-y-6">
            {hasImages ? (
              <div className="space-y-4">
                {/* Center Main Image Frame */}
                <div className="relative rounded-2xl border border-slate-100 bg-white p-6 shadow-md flex flex-col items-center justify-center aspect-square overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
                  
                  {/* Corner Brand highlights */}
                  <div className="absolute -left-12 -top-12 w-24 h-24 rounded-full bg-brand-green/5 blur-2xl" />
                  <div className="absolute -right-12 -bottom-12 w-24 h-24 rounded-full bg-brand-blue/5 blur-2xl" />
                  
                  <img
                    src={productImages[activeImageIndex]}
                    alt={product.name}
                    className="relative z-10 max-w-full max-h-full object-contain hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>

                {/* Thumbnail Previews (only if multiple images exist) */}
                {productImages.length > 1 && (
                  <div className="flex flex-wrap gap-2.5 justify-center mt-3">
                    {productImages.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImageIndex(idx)}
                        className={`h-16 w-16 rounded-xl border-2 p-1.5 bg-white overflow-hidden transition-all shadow-sm ${
                          activeImageIndex === idx 
                            ? 'border-brand-green ring-1 ring-brand-green/20' 
                            : 'border-slate-100 hover:border-slate-300'
                        }`}
                      >
                        <img src={img} alt={`Preview ${idx + 1}`} className="w-full h-full object-contain" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              /* Fallback molecular schematic representation */
              <div className="relative rounded-2xl border border-slate-100 bg-white p-8 sm:p-12 shadow-md flex flex-col items-center justify-center aspect-square overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
                
                {/* Corner Brand highlights */}
                <div className="absolute -left-12 -top-12 w-24 h-24 rounded-full bg-brand-green/5 blur-2xl" />
                <div className="absolute -right-12 -bottom-12 w-24 h-24 rounded-full bg-brand-blue/5 blur-2xl" />
                
                <div className="relative flex flex-col items-center text-center">
                  <div className="mb-4 rounded-full bg-slate-50 p-4 border border-slate-100 text-brand-green">
                    <Activity className="h-10 w-10 animate-pulse" />
                  </div>
                  
                  <span className={`inline-flex rounded-full border px-3 py-0.5 text-xs font-bold uppercase tracking-wider ${getCategoryColor(product.category)}`}>
                    {product.category}
                  </span>

                  <h3 className="mt-4 text-3xl font-display font-bold text-brand-dark tracking-tight">
                    {product.name}
                  </h3>
                  
                  <span className="text-xs text-slate-400 mt-1 uppercase font-semibold tracking-wider">
                    Dose: {product.dosageForm} | Pack: {product.packSize}
                  </span>
                </div>
              </div>
            )}

            {/* Quality assurance indicator */}
            <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm flex items-center gap-3">
              <div className="rounded-lg bg-emerald-50 p-2 text-brand-green">
                <Award className="h-5 w-5" />
              </div>
              <div className="text-left leading-tight">
                <p className="text-xs font-bold text-slate-900">WHO-GMP & Quality Assured</p>
                <p className="text-[10px] text-slate-400">Guaranteed batch analysis and regulatory safety</p>
              </div>
            </div>
          </div>

          {/* Column 2: Clinical Details & Specifications */}
          <div className="lg:col-span-7 space-y-8 bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 shadow-sm">
            
            {/* Header info */}
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                Official Formulation Dossier
              </span>
              <h2 className="text-3xl font-display font-bold text-brand-dark tracking-tight mt-1">
                {product.name}
              </h2>
              <span className="inline-block h-1 w-12 bg-brand-green rounded-full mt-2.5" />
            </div>

            {/* Active Composition Breakdown */}
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 text-left">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                Active Chemical Ingredients
              </span>
              <p className="text-sm font-semibold text-slate-800 italic leading-relaxed">
                {product.composition}
              </p>
            </div>

            {/* Detailed scientific overview */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Product Profile & Mechanism
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed text-justify">
                {product.overview}
              </p>
            </div>

            {/* Clinical Indications */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Target Therapeutic Indications
              </h4>
              <div className="rounded-lg border border-slate-100 bg-slate-50/50 p-4">
                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  {product.indications}
                </p>
              </div>
            </div>

            {/* Formatted benefits list */}
            {product.benefits && (
              <div className="space-y-3.5">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  Therapeutic Benefits & Advantages
                </h4>
                <ul className="space-y-2.5 text-xs text-slate-600">
                  {product.benefits.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4.5 w-4.5 text-brand-green shrink-0 mt-0.5" />
                      <span className="font-medium">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Dosing Guidelines */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Standard Administration Guidelines
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed italic">
                {product.usage}
              </p>
            </div>

            {/* Core B2B Call to Action */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onOpenInquiry(product.name)}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-green hover:bg-brand-greenDark py-3 px-6 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-green-100 hover:shadow-xl hover:shadow-green-200 transition-all active:scale-[0.98]"
              >
                <Send className="h-4 w-4" />
                Request Commercial Quote
              </button>
              
              <Link
                to="/business"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 hover:bg-slate-50 py-3 px-6 text-xs font-bold uppercase tracking-wider text-slate-600 transition-colors"
              >
                Partnership Details
              </Link>
            </div>

          </div>

        </div>
      </section>

      {/* Regulatory medical disclaimer */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-5 flex items-start gap-3.5">
          <ShieldAlert className="h-5 w-5 text-brand-red shrink-0 mt-0.5" />
          <div className="text-left space-y-1">
            <span className="text-[10px] font-bold text-brand-red uppercase tracking-widest block">
              Regulatory Compliance & Safety Notice
            </span>
            <p className="text-[10.5px] text-slate-600 leading-relaxed">
              <strong>Attention Licensed Professionals:</strong> This product sheet compiles scientific literature and pharmacopoeial references. Product specifications, descriptions, and packaging details are provided strictly for business stockists, distribution partners, institutional pharmacy buyers, and physicians. This data is not intended for self-diagnosis or direct consumer ordering. Every order is cleared strictly under standard regulatory validations.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
