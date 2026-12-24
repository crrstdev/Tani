'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  CheckCircle2,
  Cog,
  Droplets,
  Package,
  Shovel,
  Sprout,
  Truck,
  Wheat,
} from 'lucide-react';
import { useLocaleContext } from './LocaleContext';

const STAGE_ICONS = {
  shovel: Shovel,
  sprout: Sprout,
  droplets: Droplets,
  wheat: Wheat,
  cog: Cog,
  package: Package,
  truck: Truck,
} as const;

export function FarmingProcess() {
  const { dict } = useLocaleContext();
  const [activeStep, setActiveStep] = useState<number>(1);
  const stages = dict.farming.stages;
  const currentStage =
    stages.find((stage) => stage.step === activeStep) ?? stages[0]!;
  const ActiveIcon = STAGE_ICONS[currentStage.iconName];

  return (
    <section
      aria-labelledby="farming-process-heading"
      className="py-20 sm:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#4D8B43]">
            {dict.farming.eyebrow}
          </p>
          <h2
            id="farming-process-heading"
            className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#171D18] text-balance"
          >
            {dict.farming.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#171D18]/70 leading-relaxed">
            {dict.farming.subtitle}
          </p>
        </div>

        <div className="mt-10 relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-8 right-8 h-[2px] bg-[#171D18]/10"
          />

          <div
            role="tablist"
            aria-label={dict.farming.tablistAria}
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 relative"
          >
            {stages.map((stage) => {
              const Icon = STAGE_ICONS[stage.iconName];
              const isActive = stage.step === activeStep;
              return (
                <button
                  key={stage.step}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveStep(stage.step)}
                  className={`group flex flex-col items-start lg:items-center text-left lg:text-center p-3 rounded-2xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8B43] ${
                    isActive
                      ? 'bg-[#F6F5EF] ring-1 ring-[#4D8B43]/40'
                      : 'hover:bg-[#F6F5EF]/60'
                  }`}
                >
                  <span
                    className={`relative z-10 inline-flex items-center justify-center w-11 h-11 rounded-full text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#4D8B43] text-white shadow-md'
                        : 'bg-white border border-[#171D18]/15 text-[#173D2B] group-hover:border-[#4D8B43]'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="mt-3 text-[11px] font-mono font-semibold text-[#4D8B43] tabular-nums">
                    {dict.farming.stagePrefix} 0{stage.step}
                  </span>
                  <span
                    className={`mt-0.5 text-xs sm:text-sm font-semibold leading-snug ${
                      isActive ? 'text-[#173D2B]' : 'text-[#171D18]/80'
                    }`}
                  >
                    {stage.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          aria-label={currentStage.title}
          className="mt-8 rounded-2xl overflow-hidden bg-[#F6F5EF] border border-[#171D18]/10 grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[340px] bg-[#173D2B]">
            <Image
              src={currentStage.image}
              alt={currentStage.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 text-xs font-medium text-[#4D8B43]">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#173D2B] text-[#8BC34A]">
                  <ActiveIcon className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="font-mono tabular-nums">
                  {dict.farming.stagePrefix} 0{currentStage.step}{' '}
                  {dict.farming.stageOf} 0{stages.length}
                </span>
              </div>

              <h3 className="mt-4 text-2xl sm:text-3xl font-bold text-[#171D18]">
                {currentStage.title}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-[#171D18]/75 leading-relaxed">
                {currentStage.summary}
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-[#171D18]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#173D2B]">
                <CheckCircle2
                  className="w-4 h-4 text-[#4D8B43] shrink-0"
                  aria-hidden="true"
                />
                <span>{currentStage.checkpoint}</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={activeStep === 1}
                  onClick={() => setActiveStep((prev) => Math.max(1, prev - 1))}
                  className="px-3.5 py-1.5 rounded-full border border-[#171D18]/15 text-xs font-semibold text-[#171D18] hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  {dict.farming.prevBtn}
                </button>
                <button
                  type="button"
                  disabled={activeStep === stages.length}
                  onClick={() =>
                    setActiveStep((prev) => Math.min(stages.length, prev + 1))
                  }
                  className="px-3.5 py-1.5 rounded-full bg-[#173D2B] text-white text-xs font-semibold hover:bg-[#1f513a] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  {dict.farming.nextBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
