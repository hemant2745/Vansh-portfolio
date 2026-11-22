'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, Shield, ChevronRight, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenAdmin: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Performance', href: '#performance', highlight: true },
  { label: 'Universities', href: '#universities' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Research', href: '#research' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenAdmin }: NavbarProps) {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = NAV_ITEMS.map((item) => item.href.substring(1));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 sm:px-6 lg:px-8 py-3.5">
      <div
        className={`max-w-7xl mx-auto rounded-full transition-all duration-300 ${
          isScrolled
            ? 'neu-card py-2.5 px-4 sm:px-6'
            : 'neu-card py-3 px-4 sm:px-6'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Brand Logo & Title with Neumorphic Circular Dial */}
          <a
            href="#home"
            onClick={(e) => scrollTo(e, '#home')}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-full bg-[#eef2f7] shadow-neu-flat flex items-center justify-center transition-transform duration-300 group-hover:scale-105 border border-white">
              <span className="font-display font-extrabold text-[#ff5745] text-sm tracking-wider">
                VC
              </span>
            </div>
            <div>
              <div className="font-display font-bold text-slate-800 text-sm sm:text-base tracking-wide flex items-center gap-1.5">
                Vansh Chauhan
                <span className="inline-block w-2 h-2 rounded-full bg-[#ff5745] shadow-[0_0_8px_#ff5745]" />
              </div>
              <p className="text-[10px] text-slate-500 tracking-wider uppercase font-semibold">
                College Vidya
              </p>
            </div>
          </a>

          {/* Desktop Nav Items (Tactile Pill Tabs) */}
          <nav className="hidden xl:flex items-center gap-1.5 p-1 rounded-full bg-[#eef2f7] shadow-neu-pressed-sm">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => scrollTo(e, item.href)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#ff5745] to-[#f6416c] text-white shadow-md'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  {item.label}
                  {item.highlight && !isActive && (
                    <span className="ml-1 inline-block w-1.5 h-1.5 rounded-full bg-[#ff5745]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Actions: Admin Dashboard & Connect */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onOpenAdmin}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold text-slate-700 neu-btn focus:outline-none border border-white"
              title="Edit Monthly Performance Data"
            >
              <Shield className="w-3.5 h-3.5 text-[#ff5745]" />
              <span className="hidden sm:inline">Admin</span>
              <span>Edit</span>
            </button>

            <a
              href="#contact"
              onClick={(e) => scrollTo(e, '#contact')}
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold neu-coral-btn focus:outline-none"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Connect</span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-full text-slate-600 neu-btn focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu (Sunken Neumorphic Container) */}
        {mobileMenuOpen && (
          <div className="xl:hidden mt-4 pt-3 border-t border-slate-300/50 grid grid-cols-2 gap-2 pb-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => scrollTo(e, item.href)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#ff5745] to-[#f6416c] text-white shadow-sm'
                      : 'text-slate-700 neu-btn'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-3 h-3 opacity-60" />
                </a>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
}
