import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, FileText, Briefcase, Award, ShieldAlert, HeartPulse } from 'lucide-react';
import JeshmaLogo from './JeshmaLogo';

export default function Navbar({ onOpenInquiry }) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Partner With Us', path: '/business' },
    { name: 'Quality', path: '/quality' },
    { name: 'Insights', path: '/blog' },
    { name: 'Contact', path: '/contact' }
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 w-full glassmorphism border-b transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Brand Logo Mockup */}
          <NavLink to="/" className="flex items-center">
            <JeshmaLogo className="h-11 w-11" showText={true} />
          </NavLink>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => 
                  `px-3 py-2 text-[13.5px] font-semibold tracking-wide rounded-md transition-colors ${
                    isActive 
                      ? 'text-brand-green bg-green-50/50' 
                      : 'text-slate-600 hover:text-brand-green hover:bg-slate-50'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* CTA Partner Action */}
          <div className="hidden lg:flex items-center">
            <button
              onClick={() => onOpenInquiry()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-green hover:bg-brand-greenDark px-4.5 py-2.5 text-[11px] font-bold tracking-wide uppercase text-white shadow-md shadow-green-100 hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Briefcase className="h-3.5 w-3.5" />
              Partner With Us
            </button>
          </div>

          {/* Hamburger Mobile Toggle */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white/95 backdrop-blur-lg animate-fade-in shadow-xl">
          <div className="space-y-1 px-4 py-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={handleLinkClick}
                className={({ isActive }) => 
                  `block px-4 py-3 text-[15px] font-semibold rounded-lg transition-colors ${
                    isActive 
                      ? 'text-brand-green bg-green-50' 
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <div className="pt-4 border-t border-slate-100 mt-4">
              <button
                onClick={() => {
                  handleLinkClick();
                  onOpenInquiry();
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-brand-green hover:bg-brand-greenDark py-3 px-4 text-[14px] font-bold text-white shadow-lg shadow-green-100 transition-all"
              >
                <Briefcase className="h-4 w-4" />
                Partner With Us
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
