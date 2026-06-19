import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare, ShieldCheck } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    designation: "",
    companyName: "",
    email: "",
    phone: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateForm = () => {
    let tempErrors = {};
    if (!formData.fullName.trim()) tempErrors.fullName = "Full name is required";
    if (!formData.companyName.trim()) tempErrors.companyName = "Company name is required";
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = "Email address is required";
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Please enter a valid email";
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (formData.phone.replace(/\D/g, "").length < 8) {
      tempErrors.phone = "Please enter a valid number";
    }

    if (!formData.message.trim()) tempErrors.message = "Message details are required";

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
                Commercial Channels
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
                Connect with Trade Relations
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
                Have questions regarding batch inventories, partnership opportunities, or institutional supply configurations? Connect directly with our trade relations team.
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
                    <Mail className="h-9 w-9" />
                  </div>
                  <span className="text-[10px] font-extrabold tracking-[0.2em] text-slate-300 uppercase mt-4 select-none">
                    HQ Coordinates
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Main Layout Grid */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Column 1: Contact details */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-green block">
                HQ Coordinates
              </span>
              <h2 className="text-3xl font-display font-bold text-brand-dark tracking-tight mt-1">
                Jeshma Headquarters
              </h2>
              <p className="text-xs text-slate-500 mt-2">
                Visit or call our trade management headquarters for contracts, bulk order dispatches, or partnership registrations.
              </p>
            </div>

            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4 rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
                <div className="rounded-lg bg-emerald-50 p-2.5 text-brand-green shrink-0 mt-0.5">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-900">Corporate HQ Office</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Jeshma Pharmaceuticals Pvt. Ltd.<br />
                    Dhing road Haibargaon Nabin Nagar,<br />
                    Nagaon, Assam - 782002
                  </p>
                </div>
              </div>

              {/* Call */}
              <div className="flex items-start gap-4 rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
                <div className="rounded-lg bg-cyan-50 p-2.5 text-brand-blue shrink-0 mt-0.5">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-900">Telephone Contact</h4>
                  <p className="text-xs text-slate-600 font-semibold">
                    Main Line: <a href="tel:+918638327240" className="text-brand-green hover:underline">+91 86383 27240</a>
                  </p>
                  <p className="text-[10px] text-slate-400">Available Mon-Sat, 9:00 AM - 6:00 PM IST</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
                <div className="rounded-lg bg-rose-50 p-2.5 text-brand-red shrink-0 mt-0.5">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-900">Corporate Email</h4>
                  <p className="text-xs text-slate-600 font-semibold">
                    Support Desk: <a href="mailto:jeshmapharmaceuticalspvtltd22@gmail.com" className="text-brand-blue hover:underline">jeshmapharmaceuticalspvtltd22@gmail.com</a>
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Connect WhatsApp & Social links */}
            <div className="rounded-xl border border-slate-100 bg-slate-900 p-6 text-white space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Instant Trade Channels</h4>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Connect instantly with our partnership manager. Click below to initiate a WhatsApp commercial inquiry.
              </p>
              
              <a
                href="https://wa.me/918638327240?text=Hello%20Jeshma%20Trade%20Desk,%20I%20am%20interested%20in%20distributorship%20and%20partnership%20opportunities."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] hover:bg-[#20ba56] py-3 px-4 text-xs font-bold uppercase text-white shadow-md transition-all active:scale-[0.98]"
              >
                <MessageSquare className="h-4 w-4" />
                Direct WhatsApp Channel
              </a>

              <div className="pt-2 flex items-center justify-center gap-4 text-slate-400 border-t border-slate-800">
                <span className="text-[10px] font-bold uppercase tracking-widest">Connect:</span>
                
                {/* LinkedIn Vector SVG */}
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="LinkedIn">
                  <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>

                {/* Facebook Vector SVG */}
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="Facebook">
                  <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z"/>
                  </svg>
                </a>

                {/* Twitter / X Vector SVG */}
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="Twitter">
                  <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Inquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 shadow-md">
            
            {!isSuccess ? (
              <>
                <div className="mb-6 text-left">
                  <h3 className="text-xl font-display font-bold text-brand-dark">Send B2B Message</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Please provide detailed credentials so our corporate relations officer can address your demands effectively.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        className={`w-full rounded-lg border py-2 px-3.5 text-sm outline-none transition-all ${
                          errors.fullName ? 'border-brand-red focus:ring-1 focus:ring-brand-red' : 'border-slate-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green'
                        }`}
                      />
                      {errors.fullName && <p className="text-xs text-brand-red mt-1">{errors.fullName}</p>}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                        Corporate Email Address *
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
                    {/* Company */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="Enter company name"
                        className={`w-full rounded-lg border py-2 px-3.5 text-sm outline-none transition-all ${
                          errors.companyName ? 'border-brand-red focus:ring-1 focus:ring-brand-red' : 'border-slate-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green'
                        }`}
                      />
                      {errors.companyName && <p className="text-xs text-brand-red mt-1">{errors.companyName}</p>}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                        WhatsApp / Cell Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className={`w-full rounded-lg border py-2 px-3.5 text-sm outline-none transition-all ${
                          errors.phone ? 'border-brand-red focus:ring-1 focus:ring-brand-red' : 'border-slate-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green'
                        }`}
                      />
                      {errors.phone && <p className="text-xs text-brand-red mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  {/* Designation */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                      Professional Designation
                    </label>
                    <input
                      type="text"
                      name="designation"
                      value={formData.designation}
                      onChange={handleChange}
                      placeholder="e.g. Managing Director, Purchase Manager, MR"
                      className="w-full rounded-lg border border-slate-200 py-2 px-3.5 text-sm outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                      Message / Partnership Details *
                    </label>
                    <textarea
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please specify how we can collaborate, target molecule lists, or regional logistics queries..."
                      className={`w-full rounded-lg border py-2 px-3.5 text-sm outline-none transition-all ${
                        errors.message ? 'border-brand-red focus:ring-1 focus:ring-brand-red' : 'border-slate-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green'
                      }`}
                    />
                    {errors.message && <p className="text-xs text-brand-red mt-1">{errors.message}</p>}
                  </div>

                  {/* Submit Form */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-green hover:bg-brand-greenDark px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition-all active:scale-[0.98]"
                  >
                    {isSubmitting ? "Routing to Corporate Relations Desk..." : "Submit B2B Message"}
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
                <CheckCircle2 className="h-14 w-14 text-brand-green animate-bounce" />
                <h3 className="mt-4 text-xl font-display font-bold text-brand-dark">Message Dispatched</h3>
                <p className="mt-2 text-xs text-slate-500 max-w-sm">
                  Thank you. Your corporate profile has been logged and routed to our Trade Relations representative.
                </p>
                
                <div className="mt-6 w-full rounded-lg bg-slate-50 p-4 border border-slate-100 text-left text-xs space-y-1.5 text-slate-600">
                  <p><strong>From:</strong> {formData.fullName}</p>
                  <p><strong>Company:</strong> {formData.companyName}</p>
                  <p><strong>Cell Contact:</strong> {formData.phone}</p>
                  <p><strong>Status:</strong> Awaiting callback (within 12 hours)</p>
                </div>

                <button
                  onClick={() => setIsSuccess(false)}
                  className="mt-6 text-xs font-bold text-slate-400 hover:text-brand-green underline"
                >
                  Send Another Message
                </button>
              </div>
            )}
            
          </div>

        </div>
      </section>

      {/* 3. Interactive Styled Map Placeholder */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-white p-4 shadow-md text-left">
          
          <div className="mb-4">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Geographic Registry
            </span>
            <h4 className="text-sm font-bold text-slate-900">Nagaon Distribution HQ Coordinate Map</h4>
          </div>

          {/* Premium Map graphic mockup rather than broken heavy iframe */}
          <div className="relative w-full h-80 rounded-xl bg-slate-950/95 flex flex-col items-center justify-center overflow-hidden border border-slate-800">
            {/* Grid background */}
            <div className="absolute inset-0 bg-[radial-gradient(#24a148_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-25" />
            <div className="absolute inset-0 bg-gradient-to-br from-brand-green/10 via-transparent to-brand-blue/10" />
            
            {/* Map abstract outline graphic */}
            <div className="relative text-center z-10 space-y-3.5 max-w-md p-6">
              <MapPin className="h-10 w-10 text-brand-red animate-bounce mx-auto" />
              <div className="space-y-1">
                <h5 className="text-sm font-bold text-white">Nagaon HQ Hub</h5>
                <p className="text-[11px] text-slate-400">Dhing road Haibargaon Nabin Nagar, Nagaon, Assam - 782002</p>
                <p className="text-[9px] text-brand-blueLight tracking-wide font-semibold mt-1">LAT: 26.3556° N | LON: 92.6821° E</p>
              </div>
              
              {/* Quick Google maps direct redirect link */}
              <a
                href="https://maps.google.com/?q=Dhing+road+Haibargaon+Nabin+Nagar+Nagaon+Assam+782002"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded bg-brand-green hover:bg-brand-greenDark px-4 py-2 text-[10px] font-bold uppercase text-white shadow transition-all active:scale-[0.98]"
              >
                Open Google Maps Routing
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
