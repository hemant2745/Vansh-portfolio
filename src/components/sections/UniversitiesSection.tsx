'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  GraduationCap,
  ExternalLink,
  Award,
  BookOpen,
  CheckCircle2,
  Sparkles,
  Info,
  X,
} from 'lucide-react';
import { UNIVERSITIES } from '@/data/initialData';
import { UniversityItem } from '@/types/portfolio';

export default function UniversitiesSection() {
  const [selectedUni, setSelectedUni] = useState<UniversityItem | null>(null);

  return (
    <section id="universities" className="relative py-24 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-btn text-xs font-bold text-slate-700 tracking-wider">
            <GraduationCap className="w-3.5 h-3.5 text-[#ff5745]" />
            <span>Higher Education Ecosystem</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-800 tracking-tight">
            University Ecosystem &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff5745] via-[#ff7e5f] to-[#f6416c]">
              Enrollment Experience
            </span>
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Leading accredited institutions whose degree and diploma programs form part of the higher education counseling and admission ecosystem supported through College Vidya.
          </p>

          {/* Compliance & Accuracy Disclaimer Note */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl neu-inset text-xs text-slate-600 font-medium">
            <Info className="w-4 h-4 text-[#ff5745] flex-shrink-0" />
            <span>
              Programs represented through College Vidya&apos;s independent educational advisory platform.
            </span>
          </div>
        </div>

        {/* Neumorphic University Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {UNIVERSITIES.map((uni) => (
            <div
              key={uni.id}
              className="relative rounded-3xl p-6 sm:p-8 neu-card transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between group"
            >
              {/* Top: Official Vector Logo presentation with sunken tactile container */}
              <div>
                <div className="h-28 w-full rounded-2xl neu-inset p-4 flex items-center justify-center relative overflow-hidden">
                  <div className="relative w-full h-full">
                    <Image
                      src={uni.logo}
                      alt={`${uni.name} official logo`}
                      fill
                      className="object-contain filter drop-shadow-sm transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* University Name & Accreditation */}
                <div className="mt-5 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display font-bold text-xl text-slate-800 group-hover:text-[#ff5745] transition-colors">
                      {uni.name}
                    </h3>
                  </div>

                  {uni.accreditation && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full neu-btn text-[11px] font-bold text-[#ff5745]">
                      <Award className="w-3.5 h-3.5 text-[#ff5745]" />
                      <span>{uni.accreditation}</span>
                    </div>
                  )}

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed pt-1">
                    {uni.description}
                  </p>
                </div>

                {/* Relevant Online/Distance Offerings */}
                <div className="mt-5 space-y-2.5">
                  <p className="text-[11px] uppercase tracking-wider text-slate-500 font-bold flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#ff5745]" />
                    Online &amp; Distance Degree Offerings:
                  </p>
                  <ul className="space-y-2 text-xs text-slate-700">
                    {uni.offerings.map((off, oIdx) => (
                      <li key={oIdx} className="flex items-center gap-2 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#ff5745] flex-shrink-0" />
                        <span>{off}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom: Explore Button */}
              <div className="mt-6 pt-4 border-t border-slate-300/40 flex items-center justify-between">
                <button
                  onClick={() => setSelectedUni(uni)}
                  className="neu-btn px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:text-[#ff5745] inline-flex items-center gap-2 transition-colors focus:outline-none"
                >
                  <span>Program Details</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>

                {uni.officialSite && (
                  <a
                    href={uni.officialSite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-semibold text-slate-500 hover:text-slate-800 transition-colors"
                  >
                    Official Portal &rarr;
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Modal for Program Details */}
        {selectedUni && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
            <div className="relative w-full max-w-lg rounded-3xl neu-card border border-white/80 p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-300/40 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl neu-dial flex items-center justify-center text-[#ff5745]">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-slate-800">
                      {selectedUni.name}
                    </h3>
                    <p className="text-xs text-[#ff5745] font-semibold">{selectedUni.tagline}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedUni(null)}
                  className="w-8 h-8 rounded-xl neu-btn flex items-center justify-center text-slate-500 hover:text-slate-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <p>{selectedUni.description}</p>

                <div className="p-4 rounded-2xl neu-inset">
                  <p className="font-bold text-slate-800 mb-1.5">Accreditations &amp; Recognition:</p>
                  <p className="text-[#ff5745] font-mono text-xs font-bold">{selectedUni.accreditation}</p>
                </div>

                <div>
                  <p className="font-bold text-slate-800 mb-2">Curriculum Highlights:</p>
                  <ul className="space-y-1.5">
                    {selectedUni.offerings.map((off, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#ff5745]" />
                        <span className="font-medium text-slate-700">{off}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3 border-t border-slate-300/40">
                <button
                  onClick={() => setSelectedUni(null)}
                  className="neu-btn px-4 py-2 rounded-xl text-slate-600 text-xs font-bold"
                >
                  Close
                </button>
                {selectedUni.officialSite && (
                  <a
                    href={selectedUni.officialSite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neu-coral-btn px-5 py-2.5 rounded-xl text-white font-bold text-xs inline-flex items-center gap-1.5"
                  >
                    <span>Visit Official Website</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
