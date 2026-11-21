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
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-300 uppercase tracking-widest">
            <Cpu className="w-3.5 h-3.5" />
            <span>Academic Scholarship</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Research, Innovation &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400">
              Technology
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Exploring the vanguard of human-technology interaction, robotic collaborative ergonomics, and enterprise workflow optimization.
          </p>
        </div>

        {/* Featured Research Paper Card */}
        <div className="relative rounded-3xl p-8 sm:p-10 backdrop-blur-xl bg-gradient-to-br from-slate-900/90 via-[#0e172a]/90 to-blue-950/40 border border-cyan-500/40 shadow-[0_0_40px_rgba(6,182,212,0.15)] ring-1 ring-cyan-500/20 overflow-hidden">
          {/* Subtle Ambient Backlight */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-6">
            {/* Top Publication Meta Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#00629B]/30 text-sky-300 border border-[#00629B]/60 shadow-[0_0_15px_rgba(0,98,155,0.4)] flex items-center gap-1.5 font-mono">
                  <FileText className="w-3.5 h-3.5" />
                  {RESEARCH_DATA.publication}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {RESEARCH_DATA.status}
                </span>
              </div>

              <div className="text-xs text-slate-400 font-mono">
                Academic Publication Record
              </div>
            </div>

            {/* Paper Title */}
            <div>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight leading-snug">
                &ldquo;{RESEARCH_DATA.title}&rdquo;
              </h3>
            </div>

            {/* Paper Abstract / Context */}
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {RESEARCH_DATA.paperContext}
            </p>

            {/* Research Interests Tags */}
            <div className="space-y-2 pt-2">
              <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-1.5">
                <Bot className="w-3.5 h-3.5 text-cyan-400" />
                Core Research Domains &amp; Analytical Frameworks:
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {RESEARCH_DATA.researchInterests.map((interest, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-950/80 border border-white/10 text-cyan-300 shadow-sm"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions: View Details / IEEE Link */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm shadow-[0_0_20px_rgba(6,182,212,0.35)] transition-all"
              >
                <span>View Research Synopsis</span>
                <ExternalLink className="w-4 h-4" />
              </button>

              <span className="text-xs text-slate-400 italic">
                Documented in professional resume portfolio
              </span>
            </div>
          </div>
        </div>

        {/* Modal for Paper Synopsis */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <div className="relative w-full max-w-xl rounded-3xl bg-[#0b0f19] border border-cyan-500/40 p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-white">
                      Research Overview
                    </h3>
                    <p className="text-xs text-cyan-400 font-mono">
                      Publication: IEEE Xplore
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <p className="font-bold text-white text-base">
                  &ldquo;{RESEARCH_DATA.title}&rdquo;
                </p>
                <p>{RESEARCH_DATA.paperContext}</p>
                <div className="p-3.5 rounded-xl bg-slate-950 border border-white/10 space-y-2">
                  <p className="font-semibold text-white">Key Academic Findings:</p>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                      Ergonomic harmony between automated humanoid units and factory personnel.
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                      Reduction in hazardous task repetition and operational latency.
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                      Scalable productivity metrics relevant to high-tech manufacturing ecosystems.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3 border-t border-white/10">
                <button
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-white/10 text-slate-400 text-xs font-semibold"
                >
                  Close
                </button>
                <a
                  href={RESEARCH_DATA.ieeeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs inline-flex items-center gap-1.5 shadow-md"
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
