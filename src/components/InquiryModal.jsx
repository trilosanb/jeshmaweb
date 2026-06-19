import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Mail, Phone, Building, User, Send, MessageSquare } from 'lucide-react';

export default function InquiryModal({ isOpen, onClose, productName = "" }) {
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    businessType: "Distribution Partner",
    targetProduct: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFormData(prev => ({
        ...prev,
        targetProduct: productName || ""
      }));
      setIsSuccess(false);
      setErrors({});
    }
  }, [isOpen, productName]);

  if (!isOpen) return null;

  const validateForm = () => {
    let tempErrors = {};
    if (!formData.fullName.trim()) tempErrors.fullName = "Full name is required";
    if (!formData.companyName.trim()) tempErrors.companyName = "Company/Institution is required";
    
    // Email validate
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = "Email address is required";
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }

    // Phone validate (simple 10 digit)
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (formData.phone.replace(/\D/g, "").length < 8) {
      tempErrors.phone = "Please enter a valid contact number";
    }

    if (!formData.message.trim()) tempErrors.message = "Message or requirement details is required";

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
    
    // Simulate API call for premium UX
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl transition-all duration-300 animate-slide-up border border-slate-100">
        
        {/* Decorative top border in brand colors */}
        <div className="h-2 w-full bg-gradient-to-r from-brand-green via-brand-blue to-brand-red" />

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute right-4 top-5 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Content */}
        <div className="p-6 md:p-8">
          {!isSuccess ? (
            <>
              <div className="mb-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-brand-green">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
                  B2B Lead Gateway
                </span>
                <h3 className="mt-2 text-2xl font-display font-bold text-brand-dark">
                  {productName ? `Inquire About ${productName}` : "Commercial Inquiry & Partnerships"}
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Connect with our business development team. We offer swift turnarounds for distributors, stockists, and partnership inquiries.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                      Your Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                      <input 
                        type="text" 
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        className={`w-full rounded-lg border py-2 pl-10 pr-4 text-sm outline-none transition-all ${
                          errors.fullName ? 'border-brand-red focus:ring-1 focus:ring-brand-red' : 'border-slate-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green'
                        }`}
                      />
                    </div>
                    {errors.fullName && <p className="text-xs text-brand-red mt-1">{errors.fullName}</p>}
                  </div>

                  {/* Company Name */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                      Company / Organization *
                    </label>
                    <div className="relative">
                      <Building className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                      <input 
                        type="text" 
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="Pharma Distributors Ltd"
                        className={`w-full rounded-lg border py-2 pl-10 pr-4 text-sm outline-none transition-all ${
                          errors.companyName ? 'border-brand-red focus:ring-1 focus:ring-brand-red' : 'border-slate-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green'
                        }`}
                      />
                    </div>
                    {errors.companyName && <p className="text-xs text-brand-red mt-1">{errors.companyName}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                      Corporate Email *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="partner@company.com"
                        className={`w-full rounded-lg border py-2 pl-10 pr-4 text-sm outline-none transition-all ${
                          errors.email ? 'border-brand-red focus:ring-1 focus:ring-brand-red' : 'border-slate-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green'
                        }`}
                      />
                    </div>
                    {errors.email && <p className="text-xs text-brand-red mt-1">{errors.email}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                      Mobile / WhatsApp Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                      <input 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className={`w-full rounded-lg border py-2 pl-10 pr-4 text-sm outline-none transition-all ${
                          errors.phone ? 'border-brand-red focus:ring-1 focus:ring-brand-red' : 'border-slate-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green'
                        }`}
                      />
                    </div>
                    {errors.phone && <p className="text-xs text-brand-red mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {/* Business Category */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                      Partnership Category
                    </label>
                    <select
                      name="businessType"
                      value={formData.businessType}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-200 py-2 px-3 text-sm outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green bg-white text-slate-800"
                    >
                      <option value="Distribution Partner">Distribution Partner</option>
                      <option value="Sole Distributorship">Sole Distributorship</option>
                      <option value="Bulk/Wholesale Purchase">Bulk Wholesale Buyer</option>
                      <option value="Hospital/Institutional Supplier">Hospital Supply Partner</option>
                      <option value="Sourcing Partnership">Sourcing & Supply Partnership</option>
                      <option value="Other Business Inquiry">Other Business Inquiry</option>
                    </select>
                  </div>

                  {/* Target Product */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                      Target Product (Optional)
                    </label>
                    <input 
                      type="text" 
                      name="targetProduct"
                      value={formData.targetProduct}
                      onChange={handleChange}
                      placeholder="e.g. CALQIN-K27"
                      className="w-full rounded-lg border border-slate-200 py-2 px-3 text-sm outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green"
                    />
                  </div>
                </div>

                {/* Message Requirements */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                    Requirement & Details *
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <textarea 
                      name="message"
                      rows="3"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please specify details like order volumes, target regions, or specific partnership requests..."
                      className={`w-full rounded-lg border py-2 pl-10 pr-4 text-sm outline-none transition-all ${
                        errors.message ? 'border-brand-red focus:ring-1 focus:ring-brand-red' : 'border-slate-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green'
                      }`}
                    />
                  </div>
                  {errors.message && <p className="text-xs text-brand-red mt-1">{errors.message}</p>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-green hover:bg-brand-greenDark px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-green-100 hover:shadow-xl hover:shadow-green-200 transition-all active:scale-[0.98] disabled:opacity-75 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Verifying Corporate Profile...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Submit Partnership Request
                    </>
                  )}
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center animate-fade-in">
              <CheckCircle className="h-16 w-16 text-brand-green animate-bounce" />
              <h3 className="mt-4 text-2xl font-display font-bold text-brand-dark">
                Inquiry Submitted Successfully
              </h3>
              <p className="mt-2 text-sm text-slate-500 max-w-sm">
                Thank you for reaching out to Jeshma Pharmaceuticals. Your B2B request has been routed to our Trade Relations division.
              </p>
              
              {/* Reference summary */}
              <div className="mt-6 w-full max-w-sm rounded-lg bg-slate-50 p-4 border border-slate-100 text-left text-xs space-y-2 text-slate-600">
                <p><strong>Partner Name:</strong> {formData.fullName}</p>
                <p><strong>Company:</strong> {formData.companyName}</p>
                <p><strong>Inquiry Category:</strong> {formData.businessType}</p>
                {formData.targetProduct && <p><strong>Product Scoped:</strong> {formData.targetProduct}</p>}
                <p className="text-[10px] text-slate-400 mt-2">A representative will contact you via email ({formData.email}) or phone within 12 business hours.</p>
              </div>

              <button
                onClick={onClose}
                className="mt-8 rounded-lg border border-slate-200 hover:bg-slate-50 px-6 py-2.5 text-sm font-semibold text-slate-700 transition-all active:scale-[0.98]"
              >
                Close Gateway
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
