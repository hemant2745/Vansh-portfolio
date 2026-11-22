'use client';

import React from 'react';
import {
  Compass,
  Linkedin,
  Mail,
  Phone,
  Heart,
  ArrowUp,
  Sparkles,
} from 'lucide-react';
import { PROFILE_INFO } from '@/data/initialData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-slate-300/40 bg-[#eef2f7] pt-16 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start justify-between">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl neu-dial flex items-center justify-center font-display font-black text-[#ff5745] text-base">
                VC
              </div>
              <div>
                <h4 className="font-display font-bold text-slate-800 text-lg">
                  Vansh Chauhan
                </h4>
                <p className="text-xs text-[#ff5745] font-bold">
                  Career Development Advisor • College Vidya
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-sm">
              &ldquo;Connecting Students with the Right Education. Turning Opportunities into Admissions.&rdquo; Guiding prospective higher education learners across premier accredited online universities.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Navigation
            </p>
            <div className="grid grid-cols-2 gap-2.5 text-xs text-slate-600 font-medium">
              <a href="#about" className="hover:text-[#ff5745] transition-colors">
                About Me
              </a>
              <a href="#experience" className="hover:text-[#ff5745] transition-colors">
                Experience
              </a>
              <a href="#performance" className="hover:text-[#ff5745] transition-colors">
                Performance
              </a>
              <a href="#universities" className="hover:text-[#ff5745] transition-colors">
                Universities
              </a>
              <a href="#skills" className="hover:text-[#ff5745] transition-colors">
                Skills Matrix
              </a>
              <a href="#education" className="hover:text-[#ff5745] transition-colors">
                Education
              </a>
              <a href="#research" className="hover:text-[#ff5745] transition-colors">
                Research
              </a>
              <a href="#contact" className="hover:text-[#ff5745] transition-colors">
                Contact
              </a>
            </div>
          </div>

          {/* Connect & Top */}
          <div className="md:col-span-3 space-y-3 flex flex-col md:items-end">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Connect With Me
            </p>
            <div className="flex items-center gap-3">
              <a
                href={PROFILE_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-2xl neu-btn flex items-center justify-center text-slate-600 hover:text-[#0077B5] transition-all"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PROFILE_INFO.email}`}
                className="w-10 h-10 rounded-2xl neu-btn flex items-center justify-center text-slate-600 hover:text-[#ff5745] transition-all"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={`tel:${PROFILE_INFO.phone}`}
                className="w-10 h-10 rounded-2xl neu-btn flex items-center justify-center text-slate-600 hover:text-emerald-600 transition-all"
                title="Phone"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>

            <button
              onClick={scrollToTop}
              className="mt-4 px-4 py-2 rounded-xl neu-btn text-xs font-bold text-slate-700 hover:text-[#ff5745] flex items-center gap-1.5 transition-all"
            >
              <ArrowUp className="w-3.5 h-3.5 text-[#ff5745]" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        {/* Bottom Copyright & Badges */}
        <div className="border-t border-slate-300/40 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium">
          <p>
            &copy; {new Date().getFullYear()} Vansh Chauhan. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Noida, Uttar Pradesh, India</span>
            <span>•</span>
            <span className="text-[#ff5745] font-bold">College Vidya Professional</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
