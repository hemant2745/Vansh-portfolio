'use client';

import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Send,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { PROFILE_INFO } from '@/data/initialData';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setResult({
          success: true,
          message:
            data.message ||
            'Thank you for reaching out! Your message has been received.',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setResult({
          success: false,
          message: data.error || 'Failed to submit message. Please try again.',
        });
      }
    } catch (err) {
      setResult({
        success: false,
        message: 'Network error submitting inquiry. Please reach out via email or direct call.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-300 uppercase tracking-widest">
            <Mail className="w-3.5 h-3.5" />
            <span>Direct Outreach</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Let&apos;s Connect &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400">
              Create Opportunities
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Interested in higher education online degree counseling, student enrollment strategies, or university partnerships? Get in touch directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Contact Info & Quick Action Buttons */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl p-6 sm:p-8 backdrop-blur-xl bg-slate-900/70 border border-white/10 shadow-xl space-y-6">
              <h3 className="font-display font-bold text-xl text-white">
                Contact Information
              </h3>

              <div className="space-y-4 text-sm text-slate-300">
                {/* Email */}
                <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-slate-950/60 border border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${PROFILE_INFO.email}`}
                      className="font-medium text-white hover:text-cyan-400 transition-colors truncate block"
                    >
                      {PROFILE_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-slate-950/60 border border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                      Direct Contact Number
                    </p>
                    <a
                      href={`tel:${PROFILE_INFO.phone}`}
                      className="font-medium text-white hover:text-emerald-400 transition-colors"
                    >
                      {PROFILE_INFO.phoneFormatted}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-slate-950/60 border border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400 flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                      Operating Location
                    </p>
                    <p className="font-medium text-white">{PROFILE_INFO.location}</p>
                  </div>
                </div>

                {/* LinkedIn */}
                <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-slate-950/60 border border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-[#0077B5]/20 border border-[#0077B5]/40 flex items-center justify-center text-[#0077B5] flex-shrink-0">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                      LinkedIn Profile
                    </p>
                    <a
                      href={PROFILE_INFO.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-white hover:text-[#0077B5] transition-colors truncate block"
                    >
                      {PROFILE_INFO.linkedinDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* Functional Action Buttons */}
              <div className="pt-2 flex flex-col gap-3">
                <a
                  href={`mailto:${PROFILE_INFO.email}?subject=Student%20Admissions%20Inquiry`}
                  className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm tracking-wide text-center flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.35)] transition-all"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Direct Email</span>
                </a>

                <a
                  href={`tel:${PROFILE_INFO.phone}`}
                  className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm text-center flex items-center justify-center gap-2 border border-white/10 transition-all"
                >
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>Call Me (+91 90128 58461)</span>
                </a>

                <a
                  href={PROFILE_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-[#0077B5]/20 hover:bg-[#0077B5]/30 text-sky-200 font-semibold text-sm text-center flex items-center justify-center gap-2 border border-[#0077B5]/40 transition-all"
                >
                  <Linkedin className="w-4 h-4 text-[#0077B5]" />
                  <span>Connect on LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Professional Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl p-6 sm:p-10 backdrop-blur-xl bg-slate-900/70 border border-white/10 shadow-xl space-y-6">
              <div className="border-b border-white/10 pb-4">
                <h3 className="font-display font-bold text-2xl text-white">
                  Send a Direct Message
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Have a question regarding university programs or student admissions? Fill out the form below.
                </p>
              </div>

              {/* Status Message */}
              {result && (
                <div
                  className={`p-4 rounded-2xl border flex items-center gap-3 text-xs sm:text-sm ${
                    result.success
                      ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                      : 'bg-rose-950/40 border-rose-500/40 text-rose-300'
                  }`}
                >
                  {result.success ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
                  )}
                  <span>{result.message}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, name: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 text-sm transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. rahul@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, email: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 text-sm transition-colors"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                    Subject / Program of Interest
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Inquiry regarding Online MBA programs at College Vidya"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 text-sm transition-colors"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                    Your Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your academic goals, program questions, or collaboration topic..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, message: e.target.value }))
                    }
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 text-sm transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm tracking-wide shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Transmitting Message...' : 'Submit Message'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
