import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Award, CheckCircle, ExternalLink } from 'lucide-react';
import JeshmaLogo from './JeshmaLogo';

export default function Footer({ onOpenInquiry }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark text-slate-300 border-t border-slate-800">
      
      {/* Top visual CTA bar */}
      <div className="bg-gradient-to-r from-brand-green/20 via-brand-blue/20 to-brand-red/20 border-b border-slate-800/80">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h4 className="text-lg font-display font-bold text-white tracking-tight">
              Looking for a Reliable Pharma Distribution Partner?
            </h4>
            <p className="text-xs text-slate-400 mt-1 max-w-xl">
              Gain exclusive distribution rights, premium promotional inputs, and regular WHO-GMP-compliant inventory replenishment.
            </p>
          </div>
          <button
            onClick={() => onOpenInquiry()}
            className="shrink-0 inline-flex items-center gap-2 rounded-lg bg-brand-green hover:bg-brand-greenDark px-5 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition-all active:scale-[0.98]"
          >
            Apply for Partnership
            <ExternalLink className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Main Footer grid */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          
          {/* Column 1: Brand details and Certifications */}
          <div className="space-y-6">
            <JeshmaLogo className="h-12 w-12" showText={true} lightTheme={true} />
            <p className="text-xs text-slate-400 leading-relaxed">
              Jeshma Pharmaceuticals Pvt. Ltd. is an enterprise-grade healthcare partner supplying high-potency, clinically validated pharmaceutical solutions across specialized therapeutic areas.
            </p>
            
            {/* Certifications assurances */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <span className="block text-[10px] font-bold uppercase tracking-widest text-brand-blueLight">
                Quality & Compliance
              </span>
              <div className="flex flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-1 rounded bg-slate-800 px-2 py-1 text-[10px] font-semibold text-slate-300 border border-slate-700">
                  <CheckCircle className="h-3 w-3 text-brand-green" /> GMP Certified
                </span>
                <span className="inline-flex items-center gap-1 rounded bg-slate-800 px-2 py-1 text-[10px] font-semibold text-slate-300 border border-slate-700">
                  <CheckCircle className="h-3 w-3 text-brand-green" /> WHO Standard
                </span>
                <span className="inline-flex items-center gap-1 rounded bg-slate-800 px-2 py-1 text-[10px] font-semibold text-slate-300 border border-slate-700">
                  <CheckCircle className="h-3 w-3 text-brand-green" /> ISO 9001:2015
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Sitemap Quick-links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-2">
              Corporate Sitemap
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link to="/" className="hover:text-brand-green transition-colors">Corporate Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-brand-green transition-colors">About Corporate Profile</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-brand-green transition-colors">Product Showcases</Link>
              </li>
              <li>
                <Link to="/business" className="hover:text-brand-green transition-colors">Partner With Us</Link>
              </li>
              <li>
                <Link to="/quality" className="hover:text-brand-green transition-colors">Quality Control Protocol</Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-brand-green transition-colors">Medical Health Insights</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brand-green transition-colors">Get in Touch</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Featured Therapeutic Segments */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-2">
              Therapeutic Portfolio
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link to="/products?category=Liver Care" className="hover:text-brand-green transition-colors">Liver Care formulations</Link>
              </li>
              <li>
                <Link to="/products?category=Gastro" className="hover:text-brand-green transition-colors">Gastro and Anti-reflux</Link>
              </li>
              <li>
                <Link to="/products?category=Antibiotics" className="hover:text-brand-green transition-colors">Broad Spectrum Antibiotics</Link>
              </li>
              <li>
                <Link to="/products?category=Nutraceuticals" className="hover:text-brand-green transition-colors">Active Nutraceuticals</Link>
              </li>
              <li>
                <Link to="/products?category=Bone Health" className="hover:text-brand-green transition-colors">Bone & Osteo Health</Link>
              </li>
              <li>
                <Link to="/products?category=Injectables" className="hover:text-brand-green transition-colors">Aqueous & Lyophilized Injectables</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Registered Contact Details */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-2">
              Contact Channels
            </h4>
            <ul className="space-y-3.5 text-xs text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-brand-green shrink-0" />
                <span>
                  <strong>Corporate HQ:</strong><br />
                  Jeshma Pharmaceuticals Pvt. Ltd.<br />
                  Dhing road Haibargaon Nabin Nagar,<br />
                  Nagaon, Assam - 782002
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-brand-green shrink-0" />
                <div>
                  <a href="tel:+918638327240" className="hover:text-white transition-colors">+91 86383 27240</a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-brand-green shrink-0" />
                <a href="mailto:jeshmapharmaceuticalspvtltd22@gmail.com" className="hover:text-white transition-colors">jeshmapharmaceuticalspvtltd22@gmail.com</a>
              </li>
              
              {/* WhatsApp Quick Connect */}
              <li className="pt-2">
                <a
                  href="https://wa.me/918638327240?text=Hello%20Jeshma%20Pharmaceuticals,%20I%20am%20interested%20in%20your%20distributorship%20and%20partnership%20opportunities."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] hover:bg-[#20ba56] px-4 py-2.5 text-xs font-bold uppercase text-white shadow-md transition-all active:scale-[0.98]"
                >
                  <svg className="h-4 w-4 fill-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.451 5.437 0 9.862-4.403 9.865-9.81.001-2.62-1.013-5.083-2.859-6.93C16.528 2.014 14.069.98 11.45.98c-5.438 0-9.863 4.405-9.867 9.812-.001 1.73.457 3.418 1.348 4.922L1.897 22.07l6.633-1.733zM16.9 14.137c-.285-.143-1.687-.832-1.947-.927-.26-.096-.45-.143-.639.143-.19.285-.73.927-.896 1.117-.165.19-.33.213-.614.071-.285-.143-1.204-.444-2.294-1.417-.848-.756-1.42-1.69-1.587-1.975-.166-.285-.018-.439.124-.58.128-.127.285-.333.427-.5.143-.166.19-.285.285-.475.095-.19.047-.356-.024-.5-.071-.143-.639-1.542-.876-2.11-.23-.556-.464-.48-.639-.488-.166-.008-.356-.01-.546-.01-.19 0-.5.071-.76.356-.26.285-.997.974-.997 2.375s1.02 2.754 1.162 2.944c.143.19 2.008 3.066 4.865 4.302.68.295 1.21.47 1.62.601.683.217 1.305.186 1.796.113.547-.082 1.688-.689 1.925-1.353.237-.665.237-1.235.166-1.353-.07-.118-.26-.19-.546-.333z" />
                  </svg>
                  Quick WhatsApp Chat
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Legal boundaries / notice block */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 text-center space-y-4">
          <p className="text-[10px] text-slate-500 leading-relaxed max-w-4xl mx-auto">
            <strong>Regulatory Product Information Notice:</strong> The information listed on this site is compiled strictly for pharmaceutical stockists, distributors, and licensed medical practitioners. It is not designed to replace professional medical advice, self-diagnosis, or retail dispensing. Every product listed is manufactured in partner GMP-compliant facilities under strict quality monitoring.
          </p>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-slate-500">
            <Link to="/legal?tab=privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <span>•</span>
            <Link to="/legal?tab=terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
            <span>•</span>
            <Link to="/legal?tab=disclaimer" className="hover:text-white transition-colors">Regulatory Disclaimer</Link>
            <span>•</span>
            <Link to="/legal?tab=regulatory" className="hover:text-white transition-colors">Medical Safe Notices</Link>
          </div>

          <p className="text-[11px] text-slate-500 pt-2">
            © {currentYear} Jeshma Pharmaceuticals Pvt. Ltd. All corporate rights reserved. JSM and Jeshma logo are registered trademarks.
          </p>
        </div>
      </div>
    </footer>
  );
}
