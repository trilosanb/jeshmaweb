import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

// Core Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import InquiryModal from './components/InquiryModal';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import BusinessOpportunities from './pages/BusinessOpportunities';
import QualityCompliance from './pages/QualityCompliance';
import Contact from './pages/Contact';
import HealthInsights from './pages/HealthInsights';
import Legal from './pages/Legal';

// Premium SPA Helper: Scroll to top of the screen on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [inquiryProduct, setInquiryProduct] = useState("");

  const handleOpenInquiry = (productName = "") => {
    setInquiryProduct(productName);
    setIsInquiryOpen(true);
  };

  const handleCloseInquiry = () => {
    setIsInquiryOpen(false);
    setInquiryProduct("");
  };

  return (
    <BrowserRouter>
      {/* Scroll Restorer */}
      <ScrollToTop />

      <div className="flex flex-col min-h-screen bg-slate-50 font-sans antialiased text-slate-800">
        {/* Sticky Corporate Navigation */}
        <Navbar onOpenInquiry={handleOpenInquiry} />

        {/* Primary Page Canvas */}
        <main className="flex-1 w-full">
          <Routes>
            <Route path="/" element={<Home onOpenInquiry={handleOpenInquiry} />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products onOpenInquiry={handleOpenInquiry} />} />
            <Route path="/products/:id" element={<ProductDetail onOpenInquiry={handleOpenInquiry} />} />
            <Route path="/business" element={<BusinessOpportunities />} />
            <Route path="/quality" element={<QualityCompliance />} />
            <Route path="/blog" element={<HealthInsights />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/legal" element={<Legal />} />
            {/* Fallback route */}
            <Route path="*" element={<Home onOpenInquiry={handleOpenInquiry} />} />
          </Routes>
        </main>

        {/* Premium Corporate Footer */}
        <Footer onOpenInquiry={handleOpenInquiry} />

        {/* Global B2B Inquiry lead capture modal */}
        <InquiryModal
          isOpen={isInquiryOpen}
          onClose={handleCloseInquiry}
          productName={inquiryProduct}
        />
      </div>
    </BrowserRouter>
  );
}
