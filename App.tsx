
import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import NavigationArrows from './components/NavigationArrows';
import { MenuIcon } from './components/icons/MenuIcon';
import { SLIDES } from './constants';
import type { SlideContent } from './types';

const App: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const totalSlides = SLIDES.length;

  const goToNextSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev < totalSlides - 1 ? prev + 1 : prev));
  }, [totalSlides]);

  const goToPrevSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  const goToSlide = (index: number) => {
    if (index >= 0 && index < totalSlides) {
      setCurrentSlideIndex(index);
      if (window.innerWidth < 1024) {
        setIsSidebarOpen(false);
      }
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        goToNextSlide();
      } else if (e.key === 'ArrowLeft') {
        goToPrevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [goToNextSlide, goToPrevSlide]);

  useEffect(() => {
    const handleResize = () => {
        setIsSidebarOpen(window.innerWidth >= 1024);
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);


  const CurrentSlideComponent = SLIDES[currentSlideIndex].component;

  return (
    <div className="flex h-screen w-full bg-white overflow-hidden text-slate-800">
      <Sidebar
        slides={SLIDES}
        currentSlideIndex={currentSlideIndex}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        goToSlide={goToSlide}
      />
      <main className="flex-1 flex flex-col transition-all duration-300 ease-in-out relative bg-white">
        <header className="h-16 flex items-center px-8 border-b border-slate-50 lg:hidden shrink-0 bg-white/80 backdrop-blur-md z-30 sticky top-0">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 bg-slate-50 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Open menu"
          >
            <MenuIcon />
          </button>
        </header>

        {/* Global Scroll Container */}
        <div className="relative flex-1 flex flex-col items-center overflow-y-auto custom-scrollbar scroll-smooth pt-32 pb-48 px-6 md:px-12 lg:px-20">
          <div className="w-full max-w-7xl flex items-start justify-center min-h-screen pb-20">
             <CurrentSlideComponent key={currentSlideIndex} />
          </div>
        </div>

        {/* Navigation - Fixed relative to the viewport main area */}
        <div className="fixed bottom-10 right-10 z-50 pointer-events-auto">
          <NavigationArrows
            onPrev={goToPrevSlide}
            onNext={goToNextSlide}
            currentIndex={currentSlideIndex}
            totalSlides={totalSlides}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
