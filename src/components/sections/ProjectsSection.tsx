'use client';

import React from 'react';
import {
  Rocket,
  Utensils,
  Smartphone,
  Sparkles,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react';
import { PROJECT_DATA } from '@/data/initialData';

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-300 uppercase tracking-widest">
            <Rocket className="w-3.5 h-3.5" />
            <span>Innovation &amp; Ventures</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Entrepreneurial{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400">
              Mindset
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Demonstrating business ingenuity, consumer product conceptualization, and digital-first problem solving.
          </p>
        </div>

        {/* Project Card: Fitme - Meal Delivery App */}
        <div className="rounded-3xl p-8 sm:p-10 backdrop-blur-xl bg-slate-900/70 border border-white/10 hover:border-cyan-500/40 transition-all duration-300 shadow-xl space-y-6 group">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform shadow-[0_0_20px_rgba(6,182,212,0.25)]">
                <Utensils className="w-7 h-7" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display font-bold text-2xl text-white group-hover:text-cyan-300 transition-colors">
                    {PROJECT_DATA.name}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40 uppercase tracking-wider">
                    {PROJECT_DATA.category}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-cyan-400 font-medium pt-0.5">
                  {PROJECT_DATA.tagline}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-950/60 px-3 py-1.5 rounded-xl border border-white/5 self-start sm:self-auto">
              <Smartphone className="w-4 h-4 text-purple-400" />
              <span>Consumer FoodTech</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {PROJECT_DATA.description}
          </p>

          {/* Core Highlights */}
          <div className="space-y-2.5">
            <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
              Key Conceptual Innovations:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {PROJECT_DATA.keyHighlights.map((hl, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-slate-950/60 border border-white/5 text-xs text-slate-300 leading-relaxed flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies Used */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-400 font-semibold mr-1">Focus Areas:</span>
              {PROJECT_DATA.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg text-xs bg-slate-800 text-slate-300 border border-white/5"
                >
                  {tech}
                </span>
              ))}
            </div>

            <span className="text-xs text-slate-500 italic">
              Academic &amp; Business Model Portfolio
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
