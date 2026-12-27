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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-btn text-xs font-bold text-slate-700 tracking-wider">
            <Mail className="w-3.5 h-3.5 text-[#ff5745]" />
            <span>Direct Outreach</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-800 tracking-tight">
            Let&apos;s Connect &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff5745] via-[#ff7e5f] to-[#f6416c]">
              Create Opportunities
            </span>
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Interested in higher education online degree counseling, student enrollment strategies, or university partnerships? Get in touch directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Contact Info & Quick Action Buttons */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl p-6 sm:p-8 neu-card space-y-6">
              <h3 className="font-display font-bold text-xl text-slate-800">
                Contact Information
              </h3>

              <div className="space-y-4 text-sm">
                {/* Email */}
                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl neu-inset">
                  <div className="w-10 h-10 rounded-xl neu-btn flex items-center justify-center text-[#ff5745] flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <p className="text-[11px] uppercase tracking-wider text-slate-500 font-bold">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${PROFILE_INFO.email}`}
                      className="font-bold text-slate-800 hover:text-[#ff5745] transition-colors truncate block"
                    >
                      {PROFILE_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl neu-inset">
                  <div className="w-10 h-10 rounded-xl neu-btn flex items-center justify-center text-emerald-600 flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-500 font-bold">
                      Direct Contact Number
                    </p>
                    <a
                      href={`tel:${PROFILE_INFO.phone}`}
                      className="font-bold text-slate-800 hover:text-emerald-600 transition-colors"
                    >
                      {PROFILE_INFO.phoneFormatted}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl neu-inset">
                  <div className="w-10 h-10 rounded-xl neu-btn flex items-center justify-center text-[#ff5745] flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-500 font-bold">
                      Operating Location
                    </p>
                    <p className="font-bold text-slate-800">{PROFILE_INFO.location}</p>
                  </div>
                </div>

                {/* LinkedIn */}
                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl neu-inset">
                  <div className="w-10 h-10 rounded-xl neu-btn flex items-center justify-center text-[#0077B5] flex-shrink-0">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <p className="text-[11px] uppercase tracking-wider text-slate-500 font-bold">
                      LinkedIn Profile
                    </p>
                    <a
                      href={PROFILE_INFO.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-slate-800 hover:text-[#0077B5] transition-colors truncate block"
                    >
                      {PROFILE_INFO.linkedinDisplay}
                    </a>
                  </div>
                </div>

                <div className="rounded-3xl p-6 sm:p-8 neu-card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl neu-btn flex items-center justify-center text-emerald-600 flex-shrink-0">
                      <MessageSquare className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-xl text-slate-800">WhatsApp</h3>
                      <p className="text-sm text-slate-500 mt-1">{PROFILE_INFO.phoneFormatted}</p>
                    </div>
                  </div>
                  <a
                    href={`https://wa.me/91${PROFILE_INFO.phone}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-3.5 rounded-2xl text-white font-bold text-sm text-center flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Functional Action Buttons */}
              <div className="pt-2 flex flex-col gap-3">
                <a
                  href={`mailto:${PROFILE_INFO.email}?subject=Student%20Admissions%20Inquiry`}
                  className="w-full py-3.5 rounded-2xl neu-coral-btn text-white font-bold text-sm tracking-wide text-center flex items-center justify-center gap-2 shadow-neu-coral transition-all"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Direct Email</span>
                </a>

                <a
                  href={`tel:${PROFILE_INFO.phone}`}
                  className="w-full py-3.5 rounded-2xl neu-btn text-slate-700 font-bold text-sm text-center flex items-center justify-center gap-2 hover:text-[#ff5745] transition-all"
                >
                  <Phone className="w-4 h-4 text-emerald-600" />
                  <span>Call Me (+91 90128 58461)</span>
                </a>

                <a
                  href={PROFILE_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-2xl neu-btn text-slate-700 font-bold text-sm text-center flex items-center justify-center gap-2 hover:text-[#0077B5] transition-all"
                >
                  <Linkedin className="w-4 h-4 text-[#0077B5]" />
                  <span>Connect on LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Professional Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl p-6 sm:p-10 neu-card space-y-6">
              <div className="border-b border-slate-300/40 pb-4">
                <h3 className="font-display font-bold text-2xl text-slate-800">
                  Send a Direct Message
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Have a question regarding university programs or student admissions? Fill out the form below.
                </p>
              </div>

              {/* Status Message */}
              {result && (
                <div
                  className={`p-4 rounded-2xl flex items-center gap-3 text-xs sm:text-sm font-semibold ${
                    result.success
                      ? 'neu-inset text-emerald-700'
                      : 'neu-inset text-rose-700'
                  }`}
                >
                  {result.success ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />
                  )}
                  <span>{result.message}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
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
                      className="w-full px-5 py-3.5 rounded-2xl neu-inset text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#ff5745]/30 text-sm transition-colors border-0"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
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
                      className="w-full px-5 py-3.5 rounded-2xl neu-inset text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#ff5745]/30 text-sm transition-colors border-0"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Subject / Program of Interest
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Inquiry regarding Online MBA programs at College Vidya"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    className="w-full px-5 py-3.5 rounded-2xl neu-inset text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#ff5745]/30 text-sm transition-colors border-0"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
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
                    className="w-full px-5 py-3.5 rounded-2xl neu-inset text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#ff5745]/30 text-sm transition-colors resize-none border-0"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 rounded-2xl neu-coral-btn text-white font-bold text-sm tracking-wide shadow-neu-coral transition-all flex items-center justify-center gap-2"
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
