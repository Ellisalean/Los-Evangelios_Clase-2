
import React from 'react';
import { ChevronLeftIcon } from './icons/ChevronLeftIcon';
import { ChevronRightIcon } from './icons/ChevronRightIcon';

interface NavigationArrowsProps {
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  totalSlides: number;
}

const NavigationArrows: React.FC<NavigationArrowsProps> = ({
  onPrev,
  onNext,
  currentIndex,
  totalSlides,
}) => {
  return (
    <div className="flex items-center gap-3 bg-white/80 backdrop-blur-md p-2 rounded-3xl shadow-2xl border border-slate-100">
      <button
        onClick={onPrev}
        disabled={currentIndex === 0}
        className="p-3 bg-white rounded-2xl shadow-sm text-slate-700 hover:bg-slate-50 hover:text-sky-600 transition-all disabled:opacity-30 disabled:cursor-not-allowed active:scale-95 border border-slate-100"
        aria-label="Previous slide"
      >
        <ChevronLeftIcon />
      </button>
      <div className="px-4 py-2 bg-slate-50 rounded-xl">
        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">
          {currentIndex + 1} <span className="mx-1 text-slate-300">/</span> {totalSlides}
        </span>
      </div>
      <button
        onClick={onNext}
        disabled={currentIndex === totalSlides - 1}
        className="p-3 bg-white rounded-2xl shadow-sm text-slate-700 hover:bg-slate-50 hover:text-sky-600 transition-all disabled:opacity-30 disabled:cursor-not-allowed active:scale-95 border border-slate-100"
        aria-label="Next slide"
      >
        <ChevronRightIcon />
      </button>
    </div>
  );
};

export default NavigationArrows;
