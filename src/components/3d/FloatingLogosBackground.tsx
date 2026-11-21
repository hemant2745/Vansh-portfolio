'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ASSETS } from '@/config/assets';

interface FloatingLogo {
  id: string;
  name: string;
  src: string;
  top: string;
  left: string;
  size: number;
  depth: number; // 1 to 3
  duration: number;
  delay: number;
  rotation: number;
  opacity: number;
}

const LOGOS: FloatingLogo[] = [
  {
    id: 'uttaranchal-1',
    name: ASSETS.universities.uttaranchal.name,
    src: ASSETS.universities.uttaranchal.logo,
    top: '12%',
    left: '6%',
    size: 190,
    depth: 1,
    duration: 18,
    delay: 0,
    rotation: -4,
    opacity: 0.35,
  },
  {
    id: 'lpu-1',
    name: ASSETS.universities.lpu.name,
    src: ASSETS.universities.lpu.logo,
    top: '22%',
    left: '78%',
    size: 200,
    depth: 2,
    duration: 22,
    delay: 2,
    rotation: 5,
    opacity: 0.35,
  },
  {
    id: 'manipal-1',
    name: ASSETS.universities.manipal.name,
    src: ASSETS.universities.manipal.logo,
    top: '48%',
    left: '4%',
    size: 210,
    depth: 3,
    duration: 25,
    delay: 4,
    rotation: -3,
    opacity: 0.35,
  },
  {
    id: 'amity-1',
    name: ASSETS.universities.amity.name,
    src: ASSETS.universities.amity.logo,
    top: '64%',
    left: '82%',
    size: 200,
    depth: 2,
    duration: 20,
    delay: 1,
    rotation: 6,
    opacity: 0.35,
  },
  {
    id: 'nmims-1',
    name: ASSETS.universities.nmims.name,
    src: ASSETS.universities.nmims.logo,
    top: '80%',
    left: '12%',
    size: 190,
    depth: 1,
    duration: 24,
    delay: 3,
    rotation: -5,
    opacity: 0.35,
  },
  {
    id: 'dpu-1',
    name: ASSETS.universities.dpu.name,
    src: ASSETS.universities.dpu.logo,
    top: '86%',
    left: '74%',
    size: 210,
    depth: 3,
    duration: 21,
    delay: 5,
    rotation: 4,
    opacity: 0.35,
  },
  {
    id: 'collegevidya-bg',
    name: 'College Vidya',
    src: ASSETS.organization.collegeVidya,
    top: '38%',
    left: '85%',
    size: 180,
    depth: 2,
    duration: 26,
    delay: 2,
    rotation: -2,
    opacity: 0.32,
  },
];

export default function FloatingLogosBackground() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Dynamic ambient grid overlay */}
      <div className="absolute inset-0 bg-cyber-grid bg-[size:60px_60px] opacity-[0.14] mix-blend-screen" />

      {/* Radial glow spots */}
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-[45%] right-[15%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[30%] w-[550px] h-[550px] bg-cyan-500/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Floating university logos at realistic varying depths */}
      {LOGOS.map((item) => {
        // Parallax speed based on depth
        const parallaxFactor = item.depth * 0.04;
        const translateY = scrollY * parallaxFactor;

        return (
          <div
            key={item.id}
            className="absolute transition-transform duration-700 ease-out will-change-transform"
            style={{
              top: item.top,
              left: item.left,
              transform: `translate3d(0, -${translateY}px, 0) rotate(${item.rotation}deg)`,
              opacity: item.opacity,
            }}
          >
            <div
              className="p-3 rounded-2xl backdrop-blur-[2px] bg-slate-900/40 border border-white/10 shadow-2xl transition-all duration-500 hover:opacity-90 overflow-hidden"
              style={{
                width: `${item.size}px`,
                animation: `float ${item.duration}s ease-in-out ${item.delay}s infinite`,
              }}
            >
              <div className="relative w-full h-[65px]">
                <Image
                  src={item.src}
                  alt={item.name}
                  fill
                  className="object-contain filter drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)]"
                  priority={false}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
