import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, FileText, Send, ArrowRight, Eye } from 'lucide-react';

export default function ProductCard({ product, onEnquire }) {
  // Visual mapping for dosage forms to color-coded badges
  const getDosageBadgeStyle = (form) => {
    const lowerForm = form.toLowerCase();
    if (lowerForm.includes('capsule')) {
      return 'bg-blue-50 text-blue-700 border-blue-100';
    } else if (lowerForm.includes('syrup')) {
      return 'bg-amber-50 text-amber-700 border-amber-100';
    } else if (lowerForm.includes('injection')) {
      return 'bg-rose-50 text-rose-700 border-rose-100';
    } else if (lowerForm.includes('tablet')) {
      return 'bg-purple-50 text-purple-700 border-purple-100';
    }
    return 'bg-slate-50 text-slate-700 border-slate-100';
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case "Liver Care / Nutraceutical": return "text-emerald-600 bg-emerald-50";
      case "Hepatoprotective": return "text-green-600 bg-green-50";
      case "Gastro": return "text-cyan-600 bg-cyan-50";
      case "Hematinic": return "text-red-600 bg-red-50";
      case "Analgesic / NSAID": return "text-amber-600 bg-amber-50";
      case "Nutraceutical / Antioxidant": return "text-indigo-600 bg-indigo-50";
      case "Gastro Injectable": return "text-teal-600 bg-teal-50";
      case "Antifungal": return "text-pink-600 bg-pink-50";
      case "Antibiotic": return "text-purple-600 bg-purple-50";
      case "Calcium / Bone Health / Nutraceutical": return "text-violet-600 bg-violet-50";
      default: return "text-slate-600 bg-slate-50";
    }
  };

  const productImages = product.images 
    ? (typeof product.images === 'string' ? [product.images] : product.images) 
    : [];
  const hasImages = productImages.length > 0;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm hover:shadow-xl hover:border-slate-200/80 transition-all duration-300">
      
      {/* Decorative top badge & thumbnail representation */}
      <div className="relative aspect-video w-full bg-slate-50 flex items-center justify-center p-6 border-b border-slate-100 overflow-hidden">
        
        {/* Animated backdrop grids */}
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-40 group-hover:scale-105 transition-transform duration-500" />
        
        {/* Soft abstract brand gradient indicator */}
        <div className="absolute -left-12 -top-12 w-24 h-24 rounded-full bg-brand-green/5 blur-2xl group-hover:bg-brand-green/10 transition-colors" />
        <div className="absolute -right-12 -bottom-12 w-24 h-24 rounded-full bg-brand-blue/5 blur-2xl group-hover:bg-brand-blue/10 transition-colors" />
        
        {hasImages ? (
          /* Render product thumbnail image if available */
          <img 
            src={productImages[0]} 
            alt={product.name} 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
          />
        ) : (
          /* Molecular schematic fallback */
          <div className="relative flex flex-col items-center text-center">
            <div className="mb-2.5 rounded-full bg-white p-3 shadow-sm border border-slate-100 text-brand-green group-hover:scale-110 group-hover:text-brand-blue transition-all duration-300">
              <Layers className="h-6 w-6" />
            </div>
            <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${getCategoryColor(product.category)}`}>
              {product.category}
            </span>
          </div>
        )}

        {/* Dynamic Dosage Form Floating Badge */}
        <span className={`absolute right-3 top-3 border rounded-md px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide shadow-sm bg-white z-10 ${getDosageBadgeStyle(product.dosageForm)}`}>
          {product.dosageForm}
        </span>
      </div>

      {/* Card Info Content */}
      <div className="flex flex-col flex-1 p-5 space-y-3.5">
        <div>
          <h4 className="text-lg font-display font-bold text-slate-900 group-hover:text-brand-green transition-colors">
            {product.name}
          </h4>
          <span className="text-[11px] font-semibold text-slate-400 block mt-0.5">
            Pack Size: {product.packSize}
          </span>
        </div>

        {/* Chemical Composition Description */}
        <div className="flex-1 bg-slate-50/70 rounded-lg p-3 border border-slate-100 hover:bg-slate-50 transition-colors">
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
            Active Composition
          </span>
          <p className="text-xs font-semibold text-slate-700 leading-relaxed line-clamp-2 italic">
            {product.composition}
          </p>
        </div>

        {/* Action Triggers */}
        <div className="grid grid-cols-2 gap-2.5 pt-2">
          {/* Detail Navigator */}
          <Link
            to={`/products/${product.id}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 hover:border-slate-300 hover:bg-slate-50 py-2.5 text-xs font-bold text-slate-700 transition-all active:scale-[0.97]"
          >
            <Eye className="h-3.5 w-3.5" />
            Full Formula
          </Link>

          {/* Inquiry Trigger */}
          <button
            onClick={() => onEnquire(product.name)}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-brand-green hover:bg-brand-greenDark py-2.5 text-xs font-bold text-white shadow-sm hover:shadow transition-all active:scale-[0.97]"
          >
            <Send className="h-3.5 w-3.5" />
            Enquire Now
          </button>
        </div>
      </div>
    </div>
  );
}
