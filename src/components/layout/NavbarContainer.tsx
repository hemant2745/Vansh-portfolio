'use client';

import React, { useState } from 'react';
import Navbar from './Navbar';
import AdminEditModal from '../performance/AdminEditModal';
import { MonthlyPerformance, ThresholdConfig } from '@/types/portfolio';
import { INITIAL_PERFORMANCE_DATA, INITIAL_THRESHOLDS } from '@/data/initialData';

export default function NavbarContainer() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [months, setMonths] = useState<MonthlyPerformance[]>(INITIAL_PERFORMANCE_DATA);
  const [thresholds, setThresholds] = useState<ThresholdConfig>(INITIAL_THRESHOLDS);

  const handleOpenAdmin = async () => {
    try {
      const res = await fetch('/api/performance');
      const data = await res.json();
      if (res.ok && data.success) {
        setMonths(data.data.months);
        setThresholds(data.data.thresholds);
      }
    } catch (e) {
      console.error(e);
    }
    setIsAdminOpen(true);
  };

  const handleDataUpdated = () => {
    // Reload the page to reflect saved database changes everywhere
    window.location.reload();
  };

  return (
    <>
      <Navbar onOpenAdmin={handleOpenAdmin} />
      <AdminEditModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        months={months}
        thresholds={thresholds}
        onDataUpdated={handleDataUpdated}
      />
    </>
  );
}
