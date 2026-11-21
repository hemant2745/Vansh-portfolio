'use client';

import React from 'react';
import Image from 'next/image';
import {
  GraduationCap,
  Calendar,
  MapPin,
  Sparkles,
  Building,
} from 'lucide-react';
import { EDUCATION_DATA } from '@/data/initialData';
import { ASSETS } from '@/config/assets';

export default function EducationSection() {
  return (
    <section id="education" className="relative py-24 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-300 uppercase tracking-widest">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Education &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Qualifications
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Rigorous educational foundations in business administration, financial services, commerce, and economics.
          </p>
        </div>

        {/* Education Cards Grid */}
        <div className="space-y-8">
          {EDUCATION_DATA.map((edu, idx) => {
            const isDegree = idx === 0;

            return (
              <div
                key={edu.id}
                className={`rounded-3xl backdrop-blur-xl border transition-all duration-300 shadow-xl overflow-hidden ${
                  isDegree
                    ? 'bg-gradient-to-br from-slate-900/90 via-[#0e172a]/80 to-blue-950/40 border-cyan-500/40 shadow-[0_0_30px_rgba(6,182,212,0.15)] ring-1 ring-cyan-500/20'
                    : 'p-6 sm:p-8 bg-slate-900/60 border-white/10 hover:border-cyan-500/30'
                }`}
              >
                {/* Authentic Campus Photograph Banner for Uttaranchal University */}
                {isDegree && (
                  <div className="relative w-full h-48 sm:h-64 overflow-hidden border-b border-cyan-500/20">
                    <Image
                      src={ASSETS.campus.uttaranchalCampus}
                      alt={ASSETS.campus.alt}
                      fill
                      className="object-cover transition-transform duration-700 hover:scale-105"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-[#0b0f19]/40 to-transparent" />
                    <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs text-white">
                      <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/80 border border-cyan-400/40 backdrop-blur-md font-semibold text-cyan-300">
                        <Building className="w-3.5 h-3.5" />
                        Uttaranchal University Campus
                      </span>
                      <span className="hidden sm:inline px-3 py-1 rounded-full bg-slate-950/80 border border-white/10 backdrop-blur-md text-slate-300">
                        Dehradun, Uttarakhand
                      </span>
                    </div>
                  </div>
                )}

                <div className={isDegree ? 'p-6 sm:p-8' : ''}>
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      {/* Monogram Badge */}
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center font-display font-black text-sm flex-shrink-0 ${
                          isDegree
                            ? 'bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                            : 'bg-slate-800 border border-white/10 text-slate-300'
                        }`}
                      >
                        {edu.logoText}
                      </div>

                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display font-bold text-xl text-white">
                            {edu.degree}
                          </h3>
                          {isDegree && (
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-cyan-400 text-slate-950 uppercase tracking-wider">
                              Undergraduate Degree
                            </span>
                          )}
                        </div>

                        <p className="text-sm font-semibold text-cyan-400">
                          {edu.institution}
                        </p>

                        {edu.specialization && (
                          <p className="text-xs font-medium text-purple-300">
                            Specialization: {edu.specialization}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Duration and Location */}
                    <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 text-xs text-slate-400">
                      <div className="flex items-center gap-1.5 bg-slate-950/60 px-2.5 py-1 rounded-lg border border-white/5">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        <span className="text-slate-200 font-medium">{edu.duration}</span>
                      </div>
                      {edu.location && (
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <MapPin className="w-3.5 h-3.5 text-slate-500" />
                          <span>{edu.location}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {edu.description && (
                    <p className="mt-4 pt-4 border-t border-white/5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {edu.description}
                    </p>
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
