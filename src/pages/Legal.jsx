import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ShieldCheck, Scale, AlertTriangle, AlertCircle, Bookmark } from 'lucide-react';

export default function Legal() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState("privacy");

  // Sync active tab with URL query parameters (e.g. ?tab=disclaimer)
  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam && ["privacy", "terms", "disclaimer", "regulatory"].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  const handleTabSelect = (tabId) => {
    setActiveTab(tabId);
    setSearchParams({ tab: tabId });
  };

  const tabs = [
    { id: "privacy", label: "Privacy Policy", icon: <ShieldCheck className="h-4.5 w-4.5" /> },
    { id: "terms", label: "Terms & Conditions", icon: <Scale className="h-4.5 w-4.5" /> },
    { id: "disclaimer", label: "Regulatory Disclaimer", icon: <AlertTriangle className="h-4.5 w-4.5" /> },
    { id: "regulatory", label: "Medical Safe Notices", icon: <AlertCircle className="h-4.5 w-4.5" /> }
  ];

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      
      {/* 1. Page Header */}
      <section className="bg-brand-dark text-white py-12 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(#24a148_1px,transparent_1px)] [background-size:20px_20px] opacity-10" />
        <div className="relative mx-auto max-w-4xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-green block">
            Regulatory Compliance
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
            Legal Disclosures & Policies
          </h1>
          <p className="text-sm text-slate-400 max-w-xl mx-auto font-medium">
            Review standard regulatory compliance charters, corporate trading terms, privacy standards, and clinical product notices.
          </p>
        </div>
      </section>

      {/* 2. Main content grids */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sidebar Navigation */}
          <div className="lg:col-span-4 bg-white rounded-xl border border-slate-100 p-4 shadow-sm space-y-1.5 text-left">
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 mb-2">
              Legal Directories
            </span>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => handleTabSelect(tab.id)}
                className={`w-full inline-flex items-center gap-2.5 rounded-lg px-4 py-3 text-xs font-bold tracking-wide uppercase transition-all border ${
                  activeTab === tab.id
                    ? 'bg-brand-green border-brand-green text-white shadow-sm'
                    : 'bg-white border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          {/* Core Content Box */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-100 p-6 sm:p-10 shadow-sm text-left text-xs sm:text-sm text-slate-600 space-y-6 leading-relaxed">
            
            {/* TAB 1: PRIVACY POLICY */}
            {activeTab === "privacy" && (
              <div className="space-y-4 animate-fade-in">
                <div className="border-b border-slate-100 pb-4">
                  <span className="text-[10px] font-bold text-brand-green uppercase tracking-widest">Document: 2026-PP/12</span>
                  <h2 className="text-xl sm:text-2xl font-display font-bold text-brand-dark mt-1">Privacy & Data Sourcing Policy</h2>
                </div>
                
                <p>
                  At <strong>Jeshma Pharmaceuticals Pvt. Ltd.</strong>, we operate within clean corporate boundaries. This policy documents how we secure, process, and safeguard commercial data submitted to us via B2B Inquiry Gateways, partnership and distribution applications, and direct communication channels.
                </p>

                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider pt-2">1. Data Capture Scope</h4>
                <p>
                  We capture commercial and corporate business markers specifically required to assign regional distribution rights and wholesale quotas. This includes: Applicant Name, Professional Designation, Registered Corporate Address, Contact Numbers, Email Channels, and Capital Investment Brackets. We do not gather retail customer medical charts.
                </p>

                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider pt-2">2. Processing Objectives</h4>
                <p>
                  Gathered details are routed exclusively to verify commercial viability, evaluate region distribution densities, process territorial partner contracts, ship catalogs/samples, and send trade notifications.
                </p>

                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider pt-2">3. Protection Parameters</h4>
                <p>
                  Corporate profiles are stored in encrypted databases behind secure firewalls. We never sell, trade, or leak distributor contact indices to third-party marketing entities. Access is restricted strictly to trade relations staff.
                </p>
              </div>
            )}

            {/* TAB 2: TERMS & CONDITIONS */}
            {activeTab === "terms" && (
              <div className="space-y-4 animate-fade-in">
                <div className="border-b border-slate-100 pb-4">
                  <span className="text-[10px] font-bold text-brand-blue uppercase tracking-widest">Document: 2026-TC/08</span>
                  <h2 className="text-xl sm:text-2xl font-display font-bold text-brand-dark mt-1">Corporate Terms of Trade</h2>
                </div>

                <p>
                  Every commercial order, batch transaction, monopoly contract, and partnership assignment authorized under Jeshma Pharmaceuticals is subject to these operational provisions.
                </p>

                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider pt-2">1. Regional Partner Assignments</h4>
                <p>
                  Distribution rights are assigned strictly for designated locations (cities/districts) written into the trade agreement. A partner must not supply or promote our chemical catalogs in outer territories assigned to another associate.
                </p>

                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider pt-2">2. Order Clearances & Invoicing</h4>
                <p>
                  Dispatches are processed strictly against verified bank clearances or mutual letter-of-credit terms. Prices cited are ex-factory prices, with applicable GST and regional transport charges calculated on final bills.
                </p>

                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider pt-2">3. Expiry and Damage Claims</h4>
                <p>
                  Our Alu-Alu packing shields all items. In case of transit physical damages, claims must be reported along with batch photo indicators to our trade helpdesk within 72 hours of shipment arrival for replacement clearances.
                </p>
              </div>
            )}

            {/* TAB 3: REGULATORY DISCLAIMER */}
            {activeTab === "disclaimer" && (
              <div className="space-y-4 animate-fade-in">
                <div className="border-b border-slate-100 pb-4">
                  <span className="text-[10px] font-bold text-brand-red uppercase tracking-widest">Regulatory Notice</span>
                  <h2 className="text-xl sm:text-2xl font-display font-bold text-brand-dark mt-1">FDA & Regulatory Safe Disclaimer</h2>
                </div>

                <p>
                  The content, drug formulations, compositions, package markers, and clinical explanations presented on this corporate website are compiled solely for the education of wholesale stockists, pharmaceutical traders, clinical buyers, and licensed physicians.
                </p>

                <div className="rounded-lg border border-amber-100 bg-amber-50/50 p-4 text-xs flex items-start gap-2.5">
                  <Bookmark className="h-4.5 w-4.5 text-brand-red shrink-0 mt-0.5" />
                  <p className="text-slate-700 leading-relaxed font-semibold">
                    This website does not function as a retail consumer pharmacy. None of the listed formulations are sold directly to patients online, and this web engine contains zero checkout or consumer cart mechanisms.
                  </p>
                </div>

                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider pt-2">1. No Medical Consultation Advice</h4>
                <p>
                  Descriptions must not be utilized for self-medication, clinical self-diagnosis, or replacing the professional advice of registered practitioners. Jeshma Pharmaceuticals is not liable for self-administration decisions made based on published materials.
                </p>

                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider pt-2">2. Dynamic Formulations Scope</h4>
                <p>
                  We strive to keep compositions (such as the osteo matrix in CALQIN-K27 or PPIs in GASLEZ-D) updated. However, minor clinical alterations in excipients or binders can occur. Stockists must verify active pack inserts before regional distribution.
                </p>
              </div>
            )}

            {/* TAB 4: MEDICAL SAFE NOTICES */}
            {activeTab === "regulatory" && (
              <div className="space-y-4 animate-fade-in">
                <div className="border-b border-slate-100 pb-4">
                  <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest">Medical Directive</span>
                  <h2 className="text-xl sm:text-2xl font-display font-bold text-brand-dark mt-1">Medical Safety & Product Disclaimers</h2>
                </div>

                <p>
                  Jeshma Pharmaceuticals Pvt. Ltd. operates under severe commitment to patient safety and drug monitoring. This folder details critical medical safety disclaimers:
                </p>

                <ul className="space-y-3 pt-2 text-xs">
                  <li className="flex items-start gap-2.5">
                    <span className="h-4 w-4 bg-slate-100 text-brand-green rounded-full flex items-center justify-center font-bold text-[9px] shrink-0 mt-0.5">✓</span>
                    <span><strong>Prescription-Only Rules:</strong> Every formulation categorized as a Schedule H or Schedule H1 drug (including all antibiotics and PPI injections) will be supplied strictly to licensed stockists and requires a valid physician prescription for end dispensing.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="h-4 w-4 bg-slate-100 text-brand-green rounded-full flex items-center justify-center font-bold text-[9px] shrink-0 mt-0.5">✓</span>
                    <span><strong>Nutraceutical Scope:</strong> Products like Ferrovia-XT or Lycojesh-Gold are advanced dietary supplements. They are not engineered to replace standard balanced nutrition, nor are they marketed to diagnose or prevent severe chronic diseases.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="h-4 w-4 bg-slate-100 text-brand-green rounded-full flex items-center justify-center font-bold text-[9px] shrink-0 mt-0.5">✓</span>
                    <span><strong>Active Pharmacovigilance:</strong> Adverse events or side effects must be immediately reported to our product safety desk at jeshmapharmaceuticalspvtltd22@gmail.com to fulfill regulatory reporting duties.</span>
                  </li>
                </ul>
              </div>
            )}

          </div>

        </div>
      </section>

    </div>
  );
}
