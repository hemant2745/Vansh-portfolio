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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-inset text-xs font-bold text-[#ff5745] uppercase tracking-widest">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Progression</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-800 tracking-tight">
            Professional{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff5745] to-[#f6416c]">
              Experience Journey
            </span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Demonstrated track record across student enrollment advisory, CRM operations, institutional relationships, and communication workflows.
          </p>
        </div>

        {/* Vertical Interactive Career Timeline with Neumorphic Inset Groove */}
        <div className="relative ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
          {/* Sunken Timeline Track */}
          <div className="absolute left-0 top-3 bottom-3 w-3 rounded-full neu-inset -translate-x-1/2" />

          {EXPERIENCES.map((exp) => {
            const isPrimary = exp.isCurrent;
            const isCollegeVidya = exp.company === 'College Vidya';

            return (
              <div key={exp.id} className="relative group">
                {/* Neumorphic Timeline node knob (matching circular toggle/dial from reference photo) */}
                <div
                  className={`absolute -left-[37px] sm:-left-[53px] top-2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isPrimary
                      ? 'bg-gradient-to-tr from-[#ff5745] to-[#f6416c] text-white shadow-[0_4px_12px_rgba(255,87,69,0.4)] animate-pulse'
                      : 'bg-[#eef2f7] shadow-neu-flat text-slate-500 group-hover:text-[#ff5745] border border-white'
                  }`}
                >
                  <Briefcase className="w-3.5 h-3.5" />
                </div>

                {/* Card Container (Embossed Neumorphic Card) */}
                <div
                  className={`rounded-3xl p-6 sm:p-8 neu-card border border-white transition-all duration-300 ${
                    isPrimary
                      ? 'border-l-4 border-l-[#ff5745]'
                      : 'hover:-translate-y-1'
                  }`}
                >
                  {/* Top Bar with Badges, Role & Company */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-5 mb-5">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-xl sm:text-2xl font-extrabold text-slate-800 group-hover:text-[#ff5745] transition-colors">
                          {exp.role}
                        </span>
                        {isPrimary && (
                          <span className="px-3 py-1 rounded-full text-[10px] font-extrabold bg-gradient-to-r from-[#ff5745] to-[#f6416c] text-white uppercase tracking-wider shadow-sm">
                            Primary Role
                          </span>
                        )}
                      </div>

                      {/* Prominent Company Presentation with College Vidya Official Logo */}
                      <div className="flex items-center gap-3">
                        {isCollegeVidya ? (
                          <div className="relative h-10 w-36 sm:w-44 rounded-2xl neu-inset p-2 flex items-center justify-center">
                            <Image
                              src={ASSETS.organization.collegeVidya}
                              alt={ASSETS.organization.alt}
                              fill
                              className="object-contain p-1"
                              priority
                            />
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-[#ff5745] font-bold text-sm sm:text-base">
                            <Building className="w-4 h-4 text-[#ff5745]" />
                            <span>{exp.company}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 text-xs text-slate-600">
                      <div className="flex items-center gap-1.5 neu-btn px-3 py-1.5 rounded-full border border-white">
                        <Calendar className="w-3.5 h-3.5 text-[#ff5745]" />
                        <span className="text-slate-800 font-bold">{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Responsibilities list */}
                  <div className="space-y-2.5 mb-5">
                    <p className="text-xs uppercase tracking-wider text-slate-500 font-bold">
                      Key Accountabilities &amp; Scope:
                    </p>
                    <ul className="grid grid-cols-1 gap-2.5 text-sm text-slate-700">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2.5 leading-relaxed font-medium">
                          <CheckCircle2
                            className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                              isPrimary ? 'text-[#ff5745]' : 'text-slate-400 group-hover:text-[#ff5745]'
                            }`}
                          />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Impact Highlight Badge (Neumorphic Inset Trough) */}
                  {exp.keyImpact && (
                    <div className="p-3.5 rounded-2xl neu-inset flex items-center gap-3 text-xs sm:text-sm text-slate-700">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#ff5745] to-[#f6416c] text-white flex items-center justify-center flex-shrink-0">
                        <TrendingUp className="w-3.5 h-3.5" />
                      </div>
                      <span>
                        <strong className="text-slate-900 font-bold">Documented Impact:</strong> {exp.keyImpact}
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
