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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-btn text-xs font-bold text-slate-700 tracking-wider">
            <GraduationCap className="w-3.5 h-3.5 text-[#ff5745]" />
            <span>Academic Background</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-800 tracking-tight">
            Education &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff5745] via-[#ff7e5f] to-[#f6416c]">
              Qualifications
            </span>
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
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
                className="rounded-3xl neu-card overflow-hidden transition-all duration-300 hover:-translate-y-1"
              >
                {/* Authentic Campus Photograph Banner for Uttaranchal University */}
                {isDegree && (
                  <div className="relative w-full h-48 sm:h-64 overflow-hidden border-b border-slate-300/40">
                    <Image
                      src={ASSETS.campus.uttaranchalCampus}
                      alt={ASSETS.campus.alt}
                      fill
                      className="object-cover transition-transform duration-700 hover:scale-105"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#eef2f7] via-transparent to-black/20" />
                    <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full neu-btn font-bold text-slate-800 bg-[#eef2f7]/95">
                        <Building className="w-3.5 h-3.5 text-[#ff5745]" />
                        Uttaranchal University Campus
                      </span>
                      <span className="hidden sm:inline px-3.5 py-1.5 rounded-full neu-btn text-slate-700 font-semibold bg-[#eef2f7]/95">
                        Dehradun, Uttarakhand
                      </span>
                    </div>
                  </div>
                )}

                <div className="p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      {/* Monogram Badge */}
                      <div className="w-14 h-14 rounded-2xl neu-dial flex items-center justify-center font-display font-black text-sm text-[#ff5745] flex-shrink-0">
                        {edu.logoText}
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-display font-bold text-xl text-slate-800">
                            {edu.degree}
                          </h3>
                          {isDegree && (
                            <span className="px-3 py-0.5 rounded-full text-[10px] font-bold neu-coral-btn text-white uppercase tracking-wider">
                              Undergraduate Degree
                            </span>
                          )}
                        </div>

                        <p className="text-sm font-bold text-slate-700">
                          {edu.institution}
                        </p>

                        {edu.specialization && (
                          <p className="text-xs font-semibold text-[#ff5745]">
                            Specialization: {edu.specialization}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Duration and Location */}
                    <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 text-xs">
                      <div className="flex items-center gap-1.5 neu-inset px-3 py-1.5 rounded-xl font-bold text-slate-700">
                        <Calendar className="w-3.5 h-3.5 text-[#ff5745]" />
                        <span>{edu.duration}</span>
                      </div>
                      {edu.location && (
                        <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          <span>{edu.location}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {edu.description && (
                    <p className="mt-4 pt-4 border-t border-slate-300/40 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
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
