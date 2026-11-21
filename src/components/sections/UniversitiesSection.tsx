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
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-300 uppercase tracking-widest">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Higher Education Ecosystem</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            University Ecosystem &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400">
              Enrollment Experience
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Leading accredited institutions whose degree and diploma programs form part of the higher education counseling and admission ecosystem supported through College Vidya.
          </p>

          {/* Compliance & Accuracy Disclaimer Note */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/60 border border-white/10 text-xs text-slate-400">
            <Info className="w-4 h-4 text-cyan-400 flex-shrink-0" />
            <span>
              Programs represented through College Vidya&apos;s independent educational advisory platform.
            </span>
          </div>
        </div>

        {/* 3D Floating University Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {UNIVERSITIES.map((uni) => (
            <div
              key={uni.id}
              className="relative rounded-3xl p-6 sm:p-8 backdrop-blur-xl bg-slate-900/70 border border-white/10 hover:border-cyan-500/40 transition-all duration-500 shadow-xl hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)] group hover:-translate-y-2 flex flex-col justify-between"
            >
              {/* Top: Official Vector Logo presentation with glowing container */}
              <div>
                <div className="h-24 w-full rounded-2xl bg-slate-950/80 border border-white/5 p-4 flex items-center justify-center relative overflow-hidden group-hover:border-cyan-500/30 transition-colors">
                  <div
                    className="absolute inset-0 opacity-15 blur-xl transition-opacity group-hover:opacity-30"
                    style={{ backgroundColor: uni.brandColor }}
                  />
                  <div className="relative w-full h-full">
                    <Image
                      src={uni.logo}
                      alt={`${uni.name} official logo`}
                      fill
                      className="object-contain filter drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* University Name & Accreditation */}
                <div className="mt-5 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display font-bold text-xl text-white group-hover:text-cyan-300 transition-colors">
                      {uni.name}
                    </h3>
                  </div>

                  {uni.accreditation && (
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-[10px] font-semibold text-cyan-300">
                      <Award className="w-3 h-3 text-cyan-400" />
                      <span>{uni.accreditation}</span>
                    </div>
                  )}

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed pt-1">
                    {uni.description}
                  </p>
                </div>

                {/* Relevant Online/Distance Offerings */}
                <div className="mt-5 space-y-2">
                  <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                    Online &amp; Distance Degree Offerings:
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {uni.offerings.map((off, oIdx) => (
                      <li key={oIdx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                        <span>{off}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom: Explore Button */}
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                <button
                  onClick={() => setSelectedUni(uni)}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors focus:outline-none"
                >
                  <span>Program Details</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>

                {uni.officialSite && (
                  <a
                    href={uni.officialSite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] text-slate-500 hover:text-slate-300 transition-colors"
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
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <div className="relative w-full max-w-lg rounded-3xl bg-[#0b0f19] border border-cyan-500/40 p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-white">
                      {selectedUni.name}
                    </h3>
                    <p className="text-xs text-cyan-400">{selectedUni.tagline}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedUni(null)}
                  className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <p>{selectedUni.description}</p>

                <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/10">
                  <p className="font-semibold text-white mb-2">Accreditations &amp; Recognition:</p>
                  <p className="text-cyan-300 font-mono text-xs">{selectedUni.accreditation}</p>
                </div>

                <div>
                  <p className="font-semibold text-white mb-2">Curriculum Highlights:</p>
                  <ul className="space-y-1.5">
                    {selectedUni.offerings.map((off, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                        <span>{off}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3 border-t border-white/10">
                <button
                  onClick={() => setSelectedUni(null)}
                  className="px-4 py-2 rounded-xl border border-white/10 text-slate-400 text-xs font-semibold"
                >
                  Close
                </button>
                {selectedUni.officialSite && (
                  <a
                    href={selectedUni.officialSite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs inline-flex items-center gap-1.5 shadow-md"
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
