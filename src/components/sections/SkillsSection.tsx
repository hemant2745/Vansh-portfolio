'use client';

import React from 'react';
import {
  Users,
  BarChart3,
  CheckCircle2,
  Sparkles,
  Zap,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '@/data/initialData';

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-btn text-xs font-bold text-slate-700 tracking-wider">
            <Zap className="w-3.5 h-3.5 text-[#ff5745]" />
            <span>Core Competencies</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-800 tracking-tight">
            Professional{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff5745] via-[#ff7e5f] to-[#f6416c]">
              Skills &amp; Capabilities
            </span>
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            A comprehensive matrix of student advisory expertise, relationship management, and analytical proficiency developed through rigorous academic and field experience.
          </p>
        </div>

        {/* 2 Main Skill Matrix Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const isStudent = idx === 0;
            return (
              <div
                key={idx}
                className="rounded-3xl p-6 sm:p-8 neu-card transition-all duration-300 space-y-6 flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-4 border-b border-slate-300/40 pb-5 mb-6">
                    <div className="w-14 h-14 rounded-2xl neu-dial flex items-center justify-center text-[#ff5745] flex-shrink-0">
                      {isStudent ? <Users className="w-6 h-6" /> : <BarChart3 className="w-6 h-6" />}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-xl text-slate-800">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-slate-500 font-medium">{cat.description}</p>
                    </div>
                  </div>

                  {/* Skills Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {cat.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-3.5 rounded-2xl neu-btn flex items-center gap-2.5 group hover:translate-x-1 transition-all"
                      >
                        <div className="w-6 h-6 rounded-lg neu-inset flex items-center justify-center text-[#ff5745] flex-shrink-0">
                          <CheckCircle2 className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                        </div>
                        <span className="text-xs sm:text-sm font-semibold text-slate-700 group-hover:text-slate-900 transition-colors">
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Note */}
                <div className="pt-4 border-t border-slate-300/40 flex items-center justify-between text-xs text-slate-500 font-medium">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#ff5745]" />
                    Verified Practitioner Skillset
                  </span>
                  <span className="px-3 py-1 rounded-full neu-inset text-slate-600 font-bold text-[11px]">
                    {cat.skills.length} Capabilities
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
