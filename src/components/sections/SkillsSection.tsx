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
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-300 uppercase tracking-widest">
            <Zap className="w-3.5 h-3.5" />
            <span>Core Competencies</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Professional{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400">
              Skills &amp; Capabilities
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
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
                className="rounded-3xl p-6 sm:p-8 backdrop-blur-xl bg-slate-900/70 border border-white/10 hover:border-cyan-500/30 transition-all duration-300 shadow-xl space-y-6 flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 border-b border-white/10 pb-4 mb-6">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        isStudent
                          ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                          : 'bg-purple-500/20 text-purple-400 border border-purple-500/40 shadow-[0_0_15px_rgba(168,85,247,0.3)]'
                      }`}
                    >
                      {isStudent ? <Users className="w-6 h-6" /> : <BarChart3 className="w-6 h-6" />}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-xl text-white">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-slate-400">{cat.description}</p>
                    </div>
                  </div>

                  {/* Skills Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {cat.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-3 rounded-xl bg-slate-950/60 border border-white/5 hover:border-cyan-500/30 transition-all flex items-center gap-2.5 group"
                      >
                        <CheckCircle2
                          className={`w-4 h-4 flex-shrink-0 ${
                            isStudent ? 'text-cyan-400' : 'text-purple-400'
                          } group-hover:scale-110 transition-transform`}
                        />
                        <span className="text-xs sm:text-sm font-medium text-slate-200 group-hover:text-white transition-colors">
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Note */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    Verified Practitioner Skillset
                  </span>
                  <span className="text-slate-500 font-mono">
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
