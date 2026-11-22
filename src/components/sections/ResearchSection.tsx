'use client';

import React, { useState } from 'react';
import {
  Cpu,
  ExternalLink,
  BookOpen,
  Sparkles,
  Bot,
  Zap,
  CheckCircle2,
  FileText,
  X,
} from 'lucide-react';
import { RESEARCH_DATA } from '@/data/initialData';

export default function ResearchSection() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="research" className="relative py-24 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-btn text-xs font-bold text-slate-700 tracking-wider">
            <Cpu className="w-3.5 h-3.5 text-[#ff5745]" />
            <span>Academic Scholarship</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-800 tracking-tight">
            Research, Innovation &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff5745] via-[#ff7e5f] to-[#f6416c]">
              Technology
            </span>
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Exploring the vanguard of human-technology interaction, robotic collaborative ergonomics, and enterprise workflow optimization.
          </p>
        </div>

        {/* Featured Research Paper Card */}
        <div className="relative rounded-3xl p-8 sm:p-10 neu-card space-y-6">
          <div className="space-y-6">
            {/* Top Publication Meta Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-300/40 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="px-3.5 py-1.5 rounded-full text-xs font-bold neu-btn text-slate-700 flex items-center gap-1.5 font-mono">
                  <FileText className="w-3.5 h-3.5 text-[#ff5745]" />
                  {RESEARCH_DATA.publication}
                </span>
                <span className="px-3 py-1 rounded-full text-[11px] font-bold neu-coral-btn text-white">
                  {RESEARCH_DATA.status}
                </span>
              </div>

              <div className="text-xs text-slate-500 font-mono font-semibold">
                Academic Publication Record
              </div>
            </div>

            {/* Paper Title */}
            <div>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-slate-800 tracking-tight leading-snug">
                &ldquo;{RESEARCH_DATA.title}&rdquo;
              </h3>
            </div>

            {/* Paper Abstract / Context */}
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {RESEARCH_DATA.paperContext}
            </p>

            {/* Research Interests Tags */}
            <div className="space-y-3 pt-2">
              <p className="text-xs uppercase tracking-wider text-slate-500 font-bold flex items-center gap-1.5">
                <Bot className="w-3.5 h-3.5 text-[#ff5745]" />
                Core Research Domains &amp; Analytical Frameworks:
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                {RESEARCH_DATA.researchInterests.map((interest, idx) => (
                  <span
                    key={idx}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold neu-btn text-slate-700"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions: View Details / IEEE Link */}
            <div className="pt-4 border-t border-slate-300/40 flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={() => setModalOpen(true)}
                className="neu-coral-btn inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-white font-bold text-xs sm:text-sm shadow-neu-coral transition-all"
              >
                <span>View Research Synopsis</span>
                <ExternalLink className="w-4 h-4" />
              </button>

              <span className="text-xs text-slate-500 font-medium italic">
                Documented in professional resume portfolio
              </span>
            </div>
          </div>
        </div>

        {/* Modal for Paper Synopsis */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
            <div className="relative w-full max-w-xl rounded-3xl neu-card border border-white/80 p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-300/40 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl neu-dial flex items-center justify-center text-[#ff5745]">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-slate-800">
                      Research Overview
                    </h3>
                    <p className="text-xs text-[#ff5745] font-mono font-bold">
                      Publication: IEEE Xplore
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setModalOpen(false)}
                  className="w-8 h-8 rounded-xl neu-btn flex items-center justify-center text-slate-500 hover:text-slate-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <p className="font-bold text-slate-800 text-base">
                  &ldquo;{RESEARCH_DATA.title}&rdquo;
                </p>
                <p>{RESEARCH_DATA.paperContext}</p>
                <div className="p-4 rounded-2xl neu-inset space-y-2">
                  <p className="font-bold text-slate-800">Key Academic Findings:</p>
                  <ul className="space-y-2 text-xs text-slate-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#ff5745]" />
                      <span>Ergonomic harmony between automated humanoid units and factory personnel.</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#ff5745]" />
                      <span>Reduction in hazardous task repetition and operational latency.</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#ff5745]" />
                      <span>Scalable productivity metrics relevant to high-tech manufacturing ecosystems.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3 border-t border-slate-300/40">
                <button
                  onClick={() => setModalOpen(false)}
                  className="neu-btn px-4 py-2 rounded-xl text-slate-600 text-xs font-bold"
                >
                  Close
                </button>
                <a
                  href={RESEARCH_DATA.ieeeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neu-coral-btn px-5 py-2.5 rounded-xl text-white font-bold text-xs inline-flex items-center gap-1.5"
                >
                  <span>Search on IEEE Xplore</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
