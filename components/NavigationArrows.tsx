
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
    <div className="absolute bottom-4 right-4 flex items-center gap-3 z-20">
      <button
        onClick={onPrev}
        disabled={currentIndex === 0}
        className="p-3 bg-white rounded-full shadow-lg text-slate-700 hover:bg-slate-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label="Previous slide"
      >
        <ChevronLeftIcon />
      </button>
      <span className="text-sm font-medium text-slate-500 bg-white/50 px-3 py-1 rounded-full">
        {currentIndex + 1} / {totalSlides}
      </span>
      <button
        onClick={onNext}
        disabled={currentIndex === totalSlides - 1}
        className="p-3 bg-white rounded-full shadow-lg text-slate-700 hover:bg-slate-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label="Next slide"
      >
        <ChevronRightIcon />
      </button>
    </div>
  );
};

export default NavigationArrows;
