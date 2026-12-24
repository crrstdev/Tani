'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLocaleContext } from './LocaleContext';

export function BackToTop() {
  const { dict } = useLocaleContext();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      setVisible(scrollTop > 360);
      setProgress(ratio);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  const handleScrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div
      className={`fixed bottom-20 right-4 sm:bottom-[5.25rem] sm:right-6 z-30 transition-all duration-300 ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <button
        type="button"
        onClick={handleScrollToTop}
        aria-label={dict.floating.backToTopAria}
        title={dict.floating.backToTopTitle}
        tabIndex={visible ? 0 : -1}
        aria-hidden={!visible}
        className="group relative inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/95 backdrop-blur-md text-[#173D2B] border border-[#171D18]/12 shadow-lg shadow-[#173D2B]/15 hover:bg-[#173D2B] hover:text-white transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8B43]"
      >
        <svg
          className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
          viewBox="0 0 48 48"
          aria-hidden="true"
        >
          <circle
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.1"
            strokeWidth="2.25"
          />
          <circle
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            stroke="#4D8B43"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-[stroke-dashoffset] duration-150 ease-out group-hover:stroke-[#8BC34A]"
          />
        </svg>
        <ArrowUp
          className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
