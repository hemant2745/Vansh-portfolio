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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-btn text-xs font-bold text-slate-700 tracking-wider">
            <Rocket className="w-3.5 h-3.5 text-[#ff5745]" />
            <span>Innovation &amp; Ventures</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-800 tracking-tight">
            Entrepreneurial{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff5745] via-[#ff7e5f] to-[#f6416c]">
              Mindset
            </span>
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Demonstrating business ingenuity, consumer product conceptualization, and digital-first problem solving.
          </p>
        </div>

        {/* Project Card: Fitme - Meal Delivery App */}
        <div className="rounded-3xl p-8 sm:p-10 neu-card space-y-6 group">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-300/40 pb-5">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl neu-dial flex items-center justify-center text-[#ff5745] group-hover:scale-105 transition-transform flex-shrink-0">
                <Utensils className="w-7 h-7" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-display font-bold text-2xl text-slate-800 group-hover:text-[#ff5745] transition-colors">
                    {PROJECT_DATA.name}
                  </h3>
                  <span className="px-3 py-0.5 rounded-full text-[10px] font-bold neu-coral-btn text-white uppercase tracking-wider">
                    {PROJECT_DATA.category}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#ff5745] font-semibold pt-0.5">
                  {PROJECT_DATA.tagline}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-slate-600 neu-inset px-3.5 py-1.5 rounded-xl font-semibold self-start sm:self-auto">
              <Smartphone className="w-4 h-4 text-[#ff5745]" />
              <span>Consumer FoodTech</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {PROJECT_DATA.description}
          </p>

          {/* Core Highlights */}
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-wider text-slate-500 font-bold">
              Key Conceptual Innovations:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {PROJECT_DATA.keyHighlights.map((hl, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl neu-inset text-xs text-slate-700 leading-relaxed flex items-start gap-2.5 font-medium"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#ff5745] flex-shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies Used */}
          <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-300/40">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-500 font-bold mr-1">Focus Areas:</span>
              {PROJECT_DATA.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold neu-btn text-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>

            <span className="text-xs text-slate-500 font-medium italic">
              Academic &amp; Business Model Portfolio
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
