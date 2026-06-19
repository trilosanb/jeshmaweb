import React, { useState } from 'react';
import { Briefcase, ShieldCheck, Award, FileText, CheckCircle, Smartphone, Send, Landmark, HelpCircle } from 'lucide-react';

export default function BusinessOpportunities() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    state: "",
    city: "",
    experience: "Medical Representative",
    investment: "1L to 5L",
    territory: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const benefits = [
    {
      icon: <Award className="h-6 w-6 text-brand-green" />,
      title: "Exclusive Distribution Rights",
      description: "Operate with dedicated support. We grant legally verified exclusive marketing and distribution rights for your target territory."
    },
    {
      icon: <FileText className="h-6 w-6 text-brand-blue" />,
      title: "Complimentary Promotional Inputs",
      description: "Receive corporate visual aids, product glossy catalogues, sample packaging, catch covers, writing pads, medical cards, and brand gift items."
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-brand-red" />,
      title: "WHO-GMP Sourced Inventory",
      description: "Offer top-tier products. 100% of our catalogue is formulated in audited manufacturing setups with complete certification protocols."
    },
    {
      icon: <Landmark className="h-6 w-6 text-brand-green" />,
      title: "Highly Economical Setup Caps",
      description: "Launch with moderate capital outlays. We structure low minimum order quantities (MOQ) allowing scalable B2B commercial testing."
    }
  ];

  const validateForm = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.state.trim()) tempErrors.state = "State is required";
    if (!formData.city.trim()) tempErrors.city = "City is required";
    if (!formData.territory.trim()) tempErrors.territory = "Please specify target territory";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Valid email is required";
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (formData.phone.replace(/\D/g, "").length < 8) {
      tempErrors.phone = "Valid contact number is required";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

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
                Commercial Channels
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
                Partnership & Business Opportunities
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
                Expand your corporate footprint. Partner with Jeshma Pharmaceuticals for exclusive distribution rights, marketing support, and seamless supply configurations.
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
                    <Briefcase className="h-9 w-9" />
                  </div>
                  <span className="text-[10px] font-extrabold tracking-[0.2em] text-slate-300 uppercase mt-4 select-none">
                    Distributor Hub
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Grid Benefits & Application form */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Benefits Columns */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-green block">
                Partner Advantages
              </span>
              <h2 className="text-3xl font-display font-bold text-brand-dark tracking-tight mt-1">
                Distributor Benefit Structures
              </h2>
              <p className="text-xs text-slate-500 mt-2">
                We empower our associates with professional commercial tools and legal exclusivity, laying a stable platform for mutual scalability.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {benefits.map((b, idx) => (
                <div key={idx} className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow">
                  <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-100 shrink-0 text-brand-green">
                    {b.icon}
                  </div>
                  <div className="text-left space-y-1">
                    <h4 className="text-sm font-bold text-slate-900">{b.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{b.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* List of active visual aids */}
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-6 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">Included Promotional Materials Kit</h4>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-[11px] text-slate-600">
                <li className="flex items-center gap-1.5">✓ Rigid Medical Visual Aid</li>
                <li className="flex items-center gap-1.5">✓ Glossy Product Catch Covers</li>
                <li className="flex items-center gap-1.5">✓ In-house Prescription Writing Pads</li>
                <li className="flex items-center gap-1.5">✓ MR Glossy Laminated Cards</li>
                <li className="flex items-center gap-1.5">✓ Premium Corporate Pen & Bags</li>
                <li className="flex items-center gap-1.5">✓ Scientific Literature Guides</li>
              </ul>
            </div>
          </div>

          {/* Form Columns */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 shadow-md">
            
            {!isSuccess ? (
              <>
                <div className="mb-6">
                  <h3 className="text-xl font-display font-bold text-brand-dark">Apply for Partnership & Distribution</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Submit your territorial demands. Our trade development managers will audit your application immediately.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className={`w-full rounded-lg border py-2 px-3.5 text-sm outline-none transition-all ${
                        errors.name ? 'border-brand-red focus:ring-1 focus:ring-brand-red' : 'border-slate-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green'
                      }`}
                    />
                    {errors.name && <p className="text-xs text-brand-red mt-1">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                        Contact Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="10-digit mobile"
                        className={`w-full rounded-lg border py-2 px-3.5 text-sm outline-none transition-all ${
                          errors.phone ? 'border-brand-red focus:ring-1 focus:ring-brand-red' : 'border-slate-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green'
                        }`}
                      />
                      {errors.phone && <p className="text-xs text-brand-red mt-1">{errors.phone}</p>}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                        Corporate Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter corporate email"
                        className={`w-full rounded-lg border py-2 px-3.5 text-sm outline-none transition-all ${
                          errors.email ? 'border-brand-red focus:ring-1 focus:ring-brand-red' : 'border-slate-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green'
                        }`}
                      />
                      {errors.email && <p className="text-xs text-brand-red mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* State */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                        State Target *
                      </label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        placeholder="e.g. Assam"
                        className={`w-full rounded-lg border py-2 px-3.5 text-sm outline-none transition-all ${
                          errors.state ? 'border-brand-red' : 'border-slate-200 focus:border-brand-green'
                        }`}
                      />
                      {errors.state && <p className="text-xs text-brand-red mt-1">{errors.state}</p>}
                    </div>

                    {/* City */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                        City / District Target *
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="e.g. Guwahati"
                        className={`w-full rounded-lg border py-2 px-3.5 text-sm outline-none transition-all ${
                          errors.city ? 'border-brand-red' : 'border-slate-200 focus:border-brand-green'
                        }`}
                      />
                      {errors.city && <p className="text-xs text-brand-red mt-1">{errors.city}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Experience level */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                        Current Experience
                      </label>
                      <select
                        name="experience"
                        value={formData.experience}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-slate-200 py-2 px-3 text-sm outline-none bg-white text-slate-800 focus:border-brand-green focus:ring-1 focus:ring-brand-green"
                      >
                        <option value="Medical Representative">Medical Representative</option>
                        <option value="Pharma Wholesaler">Pharma Wholesaler</option>
                        <option value="Retail Chemist / Pharmacist">Retail Chemist / Pharmacist</option>
                        <option value="New Entrepreneur">New Entrepreneur</option>
                      </select>
                    </div>

                    {/* Investment capacity */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                        Minimum Capital
                      </label>
                      <select
                        name="investment"
                        value={formData.investment}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-slate-200 py-2 px-3 text-sm outline-none bg-white text-slate-800 focus:border-brand-green focus:ring-1 focus:ring-brand-green"
                      >
                        <option value="Below 50k">Below ₹50,000</option>
                        <option value="50k to 1L">₹50,000 - ₹1,00,000</option>
                        <option value="1L to 5L">₹1,00,000 - ₹5,00,000</option>
                        <option value="Above 5L">Above ₹5,00,000</option>
                      </select>
                    </div>
                  </div>

                  {/* Target Territory details */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                      Territory Details Sought *
                    </label>
                    <input
                      type="text"
                      name="territory"
                      value={formData.territory}
                      onChange={handleChange}
                      placeholder="Specify districts or hospital accounts..."
                      className={`w-full rounded-lg border py-2 px-3.5 text-sm outline-none transition-all ${
                        errors.territory ? 'border-brand-red' : 'border-slate-200 focus:border-brand-green'
                      }`}
                    />
                    {errors.territory && <p className="text-xs text-brand-red mt-1">{errors.territory}</p>}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                      Additional Requirements
                    </label>
                    <textarea
                      name="message"
                      rows="3"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your distribution channels or target molecules..."
                      className="w-full rounded-lg border border-slate-200 py-2 px-3.5 text-sm outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green"
                    />
                  </div>

                  {/* Submit Form */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-green hover:bg-brand-greenDark px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition-all active:scale-[0.98]"
                  >
                    {isSubmitting ? "Processing territory registry..." : "Submit Partnership Application"}
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
                <CheckCircle className="h-14 w-14 text-brand-green animate-bounce" />
                <h3 className="mt-4 text-xl font-display font-bold text-brand-dark">Application Lodged</h3>
                <p className="mt-2 text-xs text-slate-500 max-w-sm">
                  Your request for exclusive partnership and distribution in <strong>{formData.city}, {formData.state}</strong> has been received. Our territorial division will audit local records and touch base.
                </p>
                <div className="mt-6 w-full rounded-lg bg-slate-50 p-4 border border-slate-100 text-left text-xs space-y-1.5 text-slate-600">
                  <p><strong>Applicant:</strong> {formData.name}</p>
                  <p><strong>Assigned Region:</strong> {formData.city} ({formData.state})</p>
                  <p><strong>Experience:</strong> {formData.experience}</p>
                  <p><strong>Investment Bracket:</strong> {formData.investment}</p>
                </div>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="mt-6 text-xs font-bold text-slate-500 hover:text-brand-green underline"
                >
                  Submit Another Location
                </button>
              </div>
            )}
            
          </div>

        </div>
      </section>

    </div>
  );
}
