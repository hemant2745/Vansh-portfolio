'use client';

import React from 'react';
import Image from 'next/image';
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  TrendingUp,
  Building,
} from 'lucide-react';
import { EXPERIENCES } from '@/data/initialData';
import { ASSETS } from '@/config/assets';

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-300 uppercase tracking-widest">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Progression</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Professional{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Experience Journey
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Demonstrated track record across student enrollment advisory, CRM operations, institutional relationships, and communication workflows.
          </p>
        </div>

        {/* Vertical Interactive Career Timeline */}
        <div className="relative border-l-2 border-cyan-500/30 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
          {EXPERIENCES.map((exp) => {
            const isPrimary = exp.isCurrent;
            const isCollegeVidya = exp.company === 'College Vidya';

            return (
              <div key={exp.id} className="relative group">
                {/* Timeline node icon */}
                <div
                  className={`absolute -left-[35px] sm:-left-[51px] top-1.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                    isPrimary
                      ? 'bg-cyan-500 border-cyan-300 text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.6)] animate-pulse'
                      : 'bg-slate-900 border-slate-600 text-slate-400 group-hover:border-cyan-400 group-hover:text-cyan-300'
                  }`}
                >
                  <Briefcase className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>

                {/* Card Container */}
                <div
                  className={`rounded-3xl p-6 sm:p-8 backdrop-blur-xl border transition-all duration-300 shadow-xl hover:shadow-[0_15px_35px_rgba(0,0,0,0.5)] ${
                    isPrimary
                      ? 'bg-gradient-to-br from-slate-900/90 via-[#0e172a]/80 to-blue-950/40 border-cyan-500/40 shadow-[0_0_30px_rgba(6,182,212,0.15)] ring-1 ring-cyan-500/20'
                      : 'bg-slate-900/60 border-white/10 hover:border-cyan-500/30'
                  }`}
                >
                  {/* Top Bar with Badges, Role & Company */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5 mb-5">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                          {exp.role}
                        </span>
                        {isPrimary && (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-cyan-400 text-slate-950 uppercase tracking-wider shadow-[0_0_12px_rgba(6,182,212,0.4)]">
                            Primary Role
                          </span>
                        )}
                      </div>

                      {/* Prominent Company Presentation with College Vidya Official Logo */}
                      <div className="flex items-center gap-3">
                        {isCollegeVidya ? (
                          <div className="relative h-9 w-32 sm:w-40 rounded-xl bg-white/5 border border-white/10 p-1.5 flex items-center justify-center">
                            <Image
                              src={ASSETS.organization.collegeVidya}
                              alt={ASSETS.organization.alt}
                              fill
                              className="object-contain"
                              priority
                            />
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-cyan-400 font-semibold text-sm sm:text-base">
                            <Building className="w-4 h-4 text-cyan-400" />
                            <span>{exp.company}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 text-xs text-slate-400">
                      <div className="flex items-center gap-1.5 bg-slate-950/60 px-2.5 py-1 rounded-lg border border-white/5">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        <span className="text-slate-200 font-medium">{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-400">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Responsibilities list */}
                  <div className="space-y-2.5 mb-5">
                    <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                      Key Accountabilities &amp; Scope:
                    </p>
                    <ul className="grid grid-cols-1 gap-2 text-sm text-slate-300">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2.5 leading-relaxed">
                          <CheckCircle2
                            className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                              isPrimary ? 'text-cyan-400' : 'text-slate-500 group-hover:text-cyan-400'
                            }`}
                          />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Impact Highlight Badge */}
                  {exp.keyImpact && (
                    <div className="p-3 rounded-xl bg-slate-950/60 border border-cyan-500/20 flex items-center gap-2.5 text-xs sm:text-sm text-slate-200">
                      <TrendingUp className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>
                        <strong className="text-white">Impact:</strong> {exp.keyImpact}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
