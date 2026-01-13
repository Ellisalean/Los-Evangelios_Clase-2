
import React from 'react';
import type { SlideContent } from '../types';
import { CloseIcon } from './icons/CloseIcon';
import { BookOpenIcon } from './icons/BookOpenIcon';

interface SidebarProps {
  slides: SlideContent[];
  currentSlideIndex: number;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  goToSlide: (index: number) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  slides,
  currentSlideIndex,
  isOpen,
  setIsOpen,
  goToSlide,
}) => {
  const progress = ((currentSlideIndex + 1) / slides.length) * 100;

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      <aside
        className={`fixed lg:relative top-0 left-0 h-full w-72 bg-white text-slate-800 flex flex-col z-50 transition-transform duration-300 ease-in-out border-r border-slate-100 shadow-2xl lg:shadow-none
                   ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        <div className="p-8 border-b border-slate-50">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="p-2.5 bg-sky-500 rounded-2xl shadow-lg shadow-sky-100">
                <BookOpenIcon />
              </div>
              <h1 className="text-xl font-black tracking-tighter text-slate-800 leading-none">
                Latin Theological Seminary
              </h1>
            </div>
            <button onClick={() => setIsOpen(false)} className="lg:hidden p-1 text-slate-400 hover:text-slate-800 transition-colors">
              <CloseIcon />
            </button>
          </div>

          <div className="space-y-2">
             <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
               <span>Progreso</span>
               <span className="text-sky-500">{Math.round(progress)}%</span>
             </div>
             <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
               <div className="h-full bg-sky-500 transition-all duration-700 ease-out" style={{ width: `${progress}%` }}></div>
             </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 custom-scrollbar">
          <ul className="space-y-2">
            {slides.map((slide, index) => (
              <li key={slide.id}>
                <button
                  onClick={() => goToSlide(index)}
                  className={`w-full text-left px-5 py-4 rounded-2xl transition-all duration-300 flex items-center gap-4 group ${
                    currentSlideIndex === index
                      ? 'bg-sky-50 text-sky-600 shadow-sm ring-1 ring-sky-100'
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                    <span className={`flex-shrink-0 w-8 h-8 rounded-xl text-[10px] flex items-center justify-center font-black transition-all ${
                        currentSlideIndex === index 
                        ? 'bg-sky-500 text-white shadow-lg shadow-sky-200 scale-110'
                        : index < currentSlideIndex 
                        ? 'bg-green-100 text-green-600'
                        : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200'
                    }`}>
                      {index < currentSlideIndex ? '✓' : index + 1}
                    </span>
                    <span className={`text-xs font-black uppercase tracking-widest truncate ${currentSlideIndex === index ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'}`}>
                      {slide.title}
                    </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-8 border-t border-slate-50">
          <button className="w-full bg-slate-900 text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-sky-600 hover:shadow-lg transition-all active:scale-95">
            Descargar Guía
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
