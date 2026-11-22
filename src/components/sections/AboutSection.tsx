'use client';

import React from 'react';
import {
  Compass,
  Users,
  Target,
  Sparkles,
  Award,
  Layers,
  HeartHandshake,
  Cpu,
} from 'lucide-react';
import { PROFILE_INFO } from '@/data/initialData';

export default function AboutSection() {
  const pillars = [
    {
      title: 'Student-Centric Counseling',
      desc: 'Understanding candidate background, career goals, and guiding them toward the ideal online or distance program.',
      icon: Users,
    },
    {
      title: 'University Relations & Programs',
      desc: 'Deep knowledge of UGC-DEB, AICTE, and NAAC accredited universities and their dynamic curricula.',
      icon: Layers,
    },
    {
      title: 'Performance & Growth',
      desc: 'Driving admissions performance and operational efficiency through disciplined CRM management and swift follow-ups.',
      icon: Target,
    },
    {
      title: 'Tech & Modern Innovation',
      desc: 'Embracing automation, data-driven student workflows, and exploring tech frontiers like humanoid robotics workflows.',
      icon: Cpu,
    },
  ];

  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-inset text-xs font-bold text-[#ff5745] uppercase tracking-widest">
            <Compass className="w-3.5 h-3.5" />
            <span>Professional Profile</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-800 tracking-tight">
            Empowering Futures Through{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff5745] to-[#f6416c]">
              Informed Education
            </span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Bridging the gap between ambitious learners and prestigious accredited universities with clarity, integrity, and operational excellence.
          </p>
        </div>

        {/* Narrative Card (Neumorphic Raised Card with Inset Dial Metrics) */}
        <div className="relative rounded-3xl neu-card p-8 sm:p-12 border border-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Narrative Text */}
            <div className="lg:col-span-8 space-y-6 text-slate-700 text-base sm:text-lg leading-relaxed font-normal">
              <p className="font-bold text-slate-900 text-lg sm:text-xl leading-relaxed">
                I am a motivated and career-focused professional working at{' '}
                <span className="text-[#ff5745] font-extrabold">College Vidya</span> as a{' '}
                <span className="text-slate-900 font-extrabold">Career Development Advisor</span>.
              </p>

              <p>
                My professional journey revolves around student counseling, university relationships, online and distance learning education, and admission enrollment.
              </p>

              <p>
                I guide students in selecting suitable academic programs based on their educational backgrounds, interests, and career aspirations. My responsibilities involve understanding student requirements, explaining university programs, supporting enrollment procedures, addressing student queries, and maintaining strong relationships throughout the admission journey.
              </p>

              {/* Inset Quote Block */}
              <blockquote className="p-5 rounded-2xl neu-inset border-l-4 border-[#ff5745] text-slate-800 font-semibold text-base sm:text-lg italic">
                &ldquo;I believe that education is not just about choosing a university or degree. It is about helping individuals make decisions that shape their future.&rdquo;
              </blockquote>

              <p className="text-slate-700 font-medium">
                I am passionate about professional growth, business performance, communication, technology, and innovation.
              </p>
            </div>

            {/* Right Contrast Card (Dark Neumorphic Card inspired by the uploaded reference UI!) */}
            <div className="lg:col-span-4 flex flex-col gap-5">
              <div className="p-6 rounded-3xl neu-dark-card text-center space-y-3 relative overflow-hidden">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#ff5745] to-[#f6416c] text-white flex items-center justify-center mx-auto shadow-md">
                  <Award className="w-6 h-6" />
                </div>
                <p className="text-4xl font-display font-black text-white">+25%</p>
                <p className="text-xs text-[#ff7e5f] font-bold uppercase tracking-wider">
                  CRM Workflow Efficiency Boost
                </p>
                <p className="text-xs text-slate-300 pt-1 leading-relaxed">
                  Demonstrated at Uttaranchal University via enhanced student communication response pipelines.
                </p>
              </div>

              <div className="p-6 rounded-3xl neu-card text-center space-y-3 border border-white">
                <div className="w-12 h-12 rounded-full bg-[#eef2f7] shadow-neu-flat text-[#ff5745] flex items-center justify-center mx-auto border border-white">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <p className="text-3xl font-display font-black text-slate-800">OLODL</p>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                  Online &amp; Distance Learning Focus
                </p>
                <p className="text-xs text-slate-600 pt-1 leading-relaxed">
                  UGC-DEB accredited undergraduate &amp; postgraduate degrees and executive masterclasses.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars Grid (Embossed Neumorphic Pods) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-3xl neu-card border border-white transition-all duration-300 hover:-translate-y-1 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#eef2f7] shadow-neu-flat flex items-center justify-center text-[#ff5745] mb-4 group-hover:scale-105 transition-transform border border-white">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-slate-800 text-base mb-2 group-hover:text-[#ff5745] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
