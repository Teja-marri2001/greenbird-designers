import React from 'react';
import { Check } from 'lucide-react';

const STEPS = [
  { number: 1, label: 'Your Idea', desc: 'Basics & Outfit' },
  { number: 2, label: 'Style & Budget', desc: 'Fabric & Colors' },
  { number: 3, label: 'Measurements', desc: 'Fit & Delivery' },
  { number: 4, label: 'Reference Images', desc: 'Sketches & Photos' },
  { number: 5, label: 'Review', desc: 'Confirm & Send' },
];

const CustomRequestProgress = ({ currentStep, onStepClick }) => {
  return (
    <div className="w-full mb-10">
      {/* Desktop & Tablet Step Bar */}
      <div className="hidden sm:flex items-center justify-between relative">
        {/* Background Connecting Line */}
        <div className="absolute top-4 left-6 right-6 h-0.5 bg-stone-200 -z-0" />
        {/* Active Progress Line */}
        <div
          className="absolute top-4 left-6 h-0.5 bg-forest-900 transition-all duration-300 -z-0"
          style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 90}%` }}
        />

        {STEPS.map((step) => {
          const isCompleted = step.number < currentStep;
          const isCurrent = step.number === currentStep;

          return (
            <button
              key={step.number}
              type="button"
              onClick={() => isCompleted && onStepClick && onStepClick(step.number)}
              disabled={!isCompleted}
              className={`flex flex-col items-center group relative z-10 ${
                isCompleted ? 'cursor-pointer' : 'cursor-default'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center font-serif text-sm font-semibold transition-all duration-200 ${
                  isCompleted
                    ? 'bg-forest-900 text-gold shadow-sm'
                    : isCurrent
                    ? 'bg-forest-900 text-white ring-4 ring-forest-100 shadow-md scale-105'
                    : 'bg-white border-2 border-stone-300 text-stone-400'
                }`}
              >
                {isCompleted ? <Check className="w-4 h-4 stroke-[2.5]" /> : step.number}
              </div>

              <span
                className={`mt-2 text-xs font-sans font-semibold tracking-wide transition-colors ${
                  isCurrent ? 'text-forest-950' : isCompleted ? 'text-forest-900' : 'text-stone-400'
                }`}
              >
                {step.label}
              </span>
              <span className="text-[10px] font-sans text-stone-500 hidden md:block">
                {step.desc}
              </span>
            </button>
          );
        })}
      </div>

      {/* Mobile Step Bar */}
      <div className="sm:hidden bg-white p-4 rounded-xl border border-stone-200 shadow-xs">
        <div className="flex items-center justify-between text-xs font-sans mb-2">
          <span className="font-semibold text-forest-950 flex items-center gap-1.5">
            <span className="w-5 h-5 rounded-full bg-forest-900 text-gold text-[11px] font-mono flex items-center justify-center font-bold">
              {currentStep}
            </span>
            <span>{STEPS[currentStep - 1]?.label}</span>
          </span>
          <span className="text-stone-500 font-mono text-[11px]">
            Step {currentStep} of {STEPS.length}
          </span>
        </div>

        {/* Mini progress bar */}
        <div className="w-full bg-stone-100 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-forest-900 h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${(currentStep / STEPS.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default CustomRequestProgress;
