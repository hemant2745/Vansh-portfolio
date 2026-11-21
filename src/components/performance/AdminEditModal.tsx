'use client';

import React, { useState } from 'react';
import {
  X,
  Lock,
  KeyRound,
  Save,
  Plus,
  Sliders,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { MonthlyPerformance, ThresholdConfig } from '@/types/portfolio';

interface AdminEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  months: MonthlyPerformance[];
  thresholds: ThresholdConfig;
  onDataUpdated: (data: { months: MonthlyPerformance[]; thresholds: ThresholdConfig }) => void;
}

export default function AdminEditModal({
  isOpen,
  onClose,
  months: initialMonths,
  thresholds: initialThresholds,
  onDataUpdated,
}: AdminEditModalProps) {
  // Auth state
  const [pin, setPin] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [authError, setAuthError] = useState('');

  // Editable records state
  const [editableMonths, setEditableMonths] = useState<MonthlyPerformance[]>(initialMonths);
  const [editableThresholds, setEditableThresholds] = useState<ThresholdConfig>(initialThresholds);

  // New month inputs
  const [showAddMonth, setShowAddMonth] = useState(false);
  const [newMonthName, setNewMonthName] = useState('December');
  const [newYear, setNewYear] = useState('2026');

  // Status and feedback
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  if (!isOpen) return null;

  // Handle PIN Authentication
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsAuthenticated(true);
        setAuthToken(data.token);
      } else {
        setAuthError(data.error || 'Invalid Admin PIN');
      }
    } catch (err) {
      setAuthError('Connection error. Try again.');
    }
  };

  // Update a single month's field
  const handleMonthChange = (
    id: string,
    field: 'admissions' | 'targetAchievement',
    val: string
  ) => {
    setEditableMonths((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        const numVal = val.trim() === '' ? null : Number(val);
        return {
          ...m,
          [field]: numVal,
        };
      })
    );
  };

  // Add new month record
  const handleAddNewMonth = async () => {
    if (!authToken) return;
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await fetch('/api/performance/month', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ month: newMonthName, year: newYear }),
      });
      const result = await res.json();
      if (res.ok && result.success) {
        setEditableMonths(result.data.months);
        onDataUpdated({
          months: result.data.months,
          thresholds: editableThresholds,
        });
        setStatusMessage({
          type: 'success',
          text: `Added ${newMonthName} ${newYear} successfully!`,
        });
        setShowAddMonth(false);
      } else {
        setStatusMessage({ type: 'error', text: result.error || 'Failed to add month' });
      }
    } catch (err) {
      setStatusMessage({ type: 'error', text: 'Network error adding month' });
    } finally {
      setSaving(false);
    }
  };

  // Save all modified performance data and thresholds
  const handleSaveAll = async () => {
    if (!authToken) return;
    setSaving(true);
    setStatusMessage(null);
    try {
      // 1. Save monthly numbers
      const resPerf = await fetch('/api/performance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ months: editableMonths }),
      });
      const dataPerf = await resPerf.json();

      // 2. Save thresholds
      const resThresh = await fetch('/api/performance/thresholds', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ thresholds: editableThresholds }),
      });
      const dataThresh = await resThresh.json();

      if (resPerf.ok && resThresh.ok) {
        setStatusMessage({
          type: 'success',
          text: 'Performance data & thresholds saved to persistent database successfully!',
        });
        onDataUpdated({
          months: dataPerf.data.months,
          thresholds: dataThresh.data.thresholds,
        });
        setTimeout(() => {
          onClose();
        }, 1200);
      } else {
        setStatusMessage({
          type: 'error',
          text: dataPerf.error || dataThresh.error || 'Failed to save changes',
        });
      }
    } catch (err) {
      setStatusMessage({ type: 'error', text: 'Network error saving performance data' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl rounded-3xl bg-[#0b0f19] border border-cyan-500/40 p-6 sm:p-8 shadow-[0_0_50px_rgba(6,182,212,0.25)] my-8 max-h-[90vh] flex flex-col justify-between">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-xl text-white flex items-center gap-2">
                Admin Performance Management
              </h3>
              <p className="text-xs text-slate-400">
                Securely update real monthly admissions and target achievement figures.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Section */}
        {!isAuthenticated ? (
          /* Authentication Screen */
          <div className="py-12 px-4 max-w-md mx-auto text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mx-auto shadow-[0_0_30px_rgba(6,182,212,0.3)]">
              <KeyRound className="w-8 h-8" />
            </div>

            <div>
              <h4 className="text-xl font-display font-bold text-white mb-2">
                Enter Admin Passcode
              </h4>
              <p className="text-xs text-slate-400">
                Performance figures are protected to prevent unauthorized visitor tampering.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <input
                  type="password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter PIN (Default: vansh@2026)"
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 text-center tracking-widest text-lg font-mono"
                  autoFocus
                />
              </div>

              {authError && (
                <div className="flex items-center justify-center gap-2 text-rose-400 text-xs">
                  <AlertCircle className="w-4 h-4" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm tracking-wide transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)]"
              >
                Authenticate &amp; Unlock
              </button>

              <p className="text-[11px] text-slate-500">
                Preset demo admin PIN: <span className="font-mono text-cyan-400">vansh@2026</span>
              </p>
            </form>
          </div>
        ) : (
          /* Editable Monthly Table & Threshold Controls */
          <div className="space-y-6 overflow-y-auto pr-1">
            {/* Feedback Banner */}
            {statusMessage && (
              <div
                className={`p-3.5 rounded-xl border flex items-center gap-2.5 text-xs sm:text-sm ${
                  statusMessage.type === 'success'
                    ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                    : 'bg-rose-950/40 border-rose-500/40 text-rose-300'
                }`}
              >
                {statusMessage.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                )}
                <span>{statusMessage.text}</span>
              </div>
            )}

            {/* Configurable Thresholds Bar */}
            <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-cyan-400" />
                  Configurable Performance Thresholds (%)
                </span>
                <span className="text-[11px] text-slate-400">
                  Customizable achievement benchmarks
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="text-[10px] text-rose-400 font-semibold block mb-1">
                    Needs Improvement Max
                  </label>
                  <input
                    type="number"
                    value={editableThresholds.needsImprovementMax}
                    onChange={(e) =>
                      setEditableThresholds((prev) => ({
                        ...prev,
                        needsImprovementMax: Number(e.target.value),
                      }))
                    }
                    className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-amber-400 font-semibold block mb-1">
                    Progressing Max
                  </label>
                  <input
                    type="number"
                    value={editableThresholds.progressingMax}
                    onChange={(e) =>
                      setEditableThresholds((prev) => ({
                        ...prev,
                        progressingMax: Number(e.target.value),
                      }))
                    }
                    className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-cyan-400 font-semibold block mb-1">
                    Near Target Max
                  </label>
                  <input
                    type="number"
                    value={editableThresholds.nearTargetMax}
                    onChange={(e) =>
                      setEditableThresholds((prev) => ({
                        ...prev,
                        nearTargetMax: Number(e.target.value),
                      }))
                    }
                    className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-emerald-400 font-semibold block mb-1">
                    Target Achieved
                  </label>
                  <input
                    type="number"
                    value={editableThresholds.targetAchievedMax}
                    onChange={(e) =>
                      setEditableThresholds((prev) => ({
                        ...prev,
                        targetAchievedMax: Number(e.target.value),
                      }))
                    }
                    className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-white text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Monthly Inputs Grid */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Monthly Performance Records ({editableMonths.length} Months Active)
                </span>
                <button
                  type="button"
                  onClick={() => setShowAddMonth(!showAddMonth)}
                  className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Future Month</span>
                </button>
              </div>

              {/* Add New Month Scalability Form */}
              {showAddMonth && (
                <div className="p-4 rounded-2xl bg-cyan-950/30 border border-cyan-500/40 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                  <div>
                    <label className="text-[11px] text-slate-300 block mb-1">Month Name</label>
                    <select
                      value={newMonthName}
                      onChange={(e) => setNewMonthName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white text-xs"
                    >
                      {[
                        'January', 'February', 'March', 'April', 'May', 'June',
                        'July', 'August', 'September', 'October', 'November', 'December'
                      ].map((m) => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-300 block mb-1">Year</label>
                    <input
                      type="number"
                      value={newYear}
                      onChange={(e) => setNewYear(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white text-xs"
                    />
                  </div>
                  <button
                    onClick={handleAddNewMonth}
                    disabled={saving}
                    className="py-2 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs"
                  >
                    Confirm &amp; Add Month
                  </button>
                </div>
              )}

              {/* Table of Months */}
              <div className="rounded-2xl border border-white/10 overflow-hidden bg-slate-950/40">
                <div className="grid grid-cols-12 gap-2 p-3 bg-slate-900/80 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-white/10">
                  <div className="col-span-4">Month &amp; Cycle</div>
                  <div className="col-span-4">Admissions Enrolled</div>
                  <div className="col-span-4">Target Achievement %</div>
                </div>

                <div className="divide-y divide-white/5 max-h-[300px] overflow-y-auto">
                  {editableMonths.map((m) => (
                    <div
                      key={m.id}
                      className="grid grid-cols-12 gap-2 p-3 items-center hover:bg-white/[0.02]"
                    >
                      <div className="col-span-4">
                        <span className="font-display font-bold text-white text-xs sm:text-sm">
                          {m.label}
                        </span>
                      </div>
                      <div className="col-span-4">
                        <input
                          type="number"
                          placeholder="e.g. 45 (or leave blank)"
                          value={m.admissions !== null && m.admissions !== undefined ? m.admissions : ''}
                          onChange={(e) => handleMonthChange(m.id, 'admissions', e.target.value)}
                          className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-white text-xs focus:border-cyan-400 focus:outline-none"
                        />
                      </div>
                      <div className="col-span-4">
                        <input
                          type="number"
                          placeholder="e.g. 95 (or leave blank)"
                          value={m.targetAchievement !== null && m.targetAchievement !== undefined ? m.targetAchievement : ''}
                          onChange={(e) => handleMonthChange(m.id, 'targetAchievement', e.target.value)}
                          className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-white text-xs focus:border-cyan-400 focus:outline-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-6">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-white/10 text-slate-400 hover:text-white text-xs font-semibold transition-colors"
          >
            Cancel
          </button>

          {isAuthenticated && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setEditableMonths(initialMonths);
                  setEditableThresholds(initialThresholds);
                }}
                className="px-4 py-2.5 rounded-xl border border-white/10 text-slate-300 hover:bg-white/5 text-xs font-semibold flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>

              <button
                type="button"
                onClick={handleSaveAll}
                disabled={saving}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? 'Persisting to Database...' : 'Save & Persist Changes'}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
