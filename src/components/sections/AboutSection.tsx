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
      color: 'from-cyan-500/20 to-blue-500/20',
      border: 'border-cyan-500/30',
      text: 'text-cyan-400',
    },
    {
      title: 'University Relations & Programs',
      desc: 'Deep knowledge of UGC-DEB, AICTE, and NAAC accredited universities and their dynamic curricula.',
      icon: Layers,
      color: 'from-purple-500/20 to-indigo-500/20',
      border: 'border-purple-500/30',
      text: 'text-purple-400',
    },
    {
      title: 'Performance & Growth',
      desc: 'Driving admissions performance and operational efficiency through disciplined CRM management and swift follow-ups.',
      icon: Target,
      color: 'from-emerald-500/20 to-teal-500/20',
      border: 'border-emerald-500/30',
      text: 'text-emerald-400',
    },
    {
      title: 'Tech & Modern Innovation',
      desc: 'Embracing automation, data-driven student workflows, and exploring tech frontiers like humanoid robotics workflows.',
      icon: Cpu,
      color: 'from-amber-500/20 to-orange-500/20',
      border: 'border-amber-500/30',
      text: 'text-amber-400',
    },
  ];

  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-300 uppercase tracking-widest">
            <Compass className="w-3.5 h-3.5" />
            <span>Professional Profile</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Empowering Futures Through{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Informed Education
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Bridging the gap between ambitious learners and prestigious accredited universities with clarity, integrity, and operational excellence.
          </p>
        </div>

        {/* Narrative Glassmorphism Card */}
        <div className="relative rounded-3xl bg-slate-900/60 border border-white/10 backdrop-blur-xl p-8 sm:p-12 shadow-2xl overflow-hidden">
          {/* Subtle Ambient Light Gradients */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            {/* Left Narrative Text */}
            <div className="lg:col-span-8 space-y-6 text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
              <p className="font-medium text-white text-lg sm:text-xl leading-relaxed">
                I am a motivated and career-focused professional working at{' '}
                <span className="text-cyan-400 font-semibold">College Vidya</span> as a{' '}
                <span className="text-purple-300 font-semibold">Career Development Advisor</span>.
              </p>

              <p>
                My professional journey revolves around student counseling, university relationships, online and distance learning education, and admission enrollment.
              </p>

              <p>
                I guide students in selecting suitable academic programs based on their educational backgrounds, interests, and career aspirations. My responsibilities involve understanding student requirements, explaining university programs, supporting enrollment procedures, addressing student queries, and maintaining strong relationships throughout the admission journey.
              </p>

              <blockquote className="p-4 rounded-2xl bg-cyan-950/40 border-l-4 border-cyan-400 text-white font-medium text-base sm:text-lg italic">
                &ldquo;I believe that education is not just about choosing a university or degree. It is about helping individuals make decisions that shape their future.&rdquo;
              </blockquote>

              <p className="text-slate-200">
                I am passionate about professional growth, business performance, communication, technology, and innovation.
              </p>
            </div>

            {/* Right Summary Metrics Card */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="p-6 rounded-2xl bg-slate-950/70 border border-cyan-500/30 backdrop-blur-md shadow-xl text-center space-y-2">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 flex items-center justify-center mx-auto">
                  <Award className="w-6 h-6" />
                </div>
                <p className="text-3xl font-display font-black text-white">+25%</p>
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                  CRM Workflow Efficiency Boost
                </p>
                <p className="text-xs text-slate-300 pt-1">
                  Demonstrated at Uttaranchal University via enhanced communication response pipelines.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-950/70 border border-purple-500/30 backdrop-blur-md shadow-xl text-center space-y-2">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-500/40 text-purple-400 flex items-center justify-center mx-auto">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <p className="text-3xl font-display font-black text-white">OLODL</p>
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                  Online &amp; Distance Learning Focus
                </p>
                <p className="text-xs text-slate-300 pt-1">
                  UGC-DEB accredited undergraduate &amp; postgraduate degrees and executive masterclasses.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className={`p-6 rounded-2xl bg-slate-900/60 border ${pillar.border} backdrop-blur-md shadow-lg hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-1 group`}
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${pillar.color} border ${pillar.border} flex items-center justify-center ${pillar.text} mb-4 transition-transform group-hover:scale-110`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-white text-base mb-2 group-hover:text-cyan-300 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
