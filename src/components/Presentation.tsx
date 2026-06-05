import { useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePresentationStore } from '@/store/presentationStore';
import { Navigation } from '@/components/Navigation';
import { ProgressBar } from '@/components/ProgressBar';

// 导入所有幻灯片
import { CoverSlide } from '@/slides/CoverSlide';
import { IntroSlide } from '@/slides/IntroSlide';
import { HistorySlide } from '@/slides/HistorySlide';
import { FleetSlide } from '@/slides/FleetSlide';
import { NetworkSlide } from '@/slides/NetworkSlide';
import { BrandSlide } from '@/slides/BrandSlide';
import { EndSlide } from '@/slides/EndSlide';

const slides = [CoverSlide, IntroSlide, HistorySlide, FleetSlide, NetworkSlide, BrandSlide, EndSlide];

export function Presentation() {
  const { currentSlide, isPlaying, nextSlide, totalSlides } = usePresentationStore();

  // 键盘导航
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        usePresentationStore.getState().prevSlide();
      }
    },
    [nextSlide]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // 自动播放
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      const { currentSlide, nextSlide } = usePresentationStore.getState();
      if (currentSlide < totalSlides - 1) {
        nextSlide();
      } else {
        usePresentationStore.getState().togglePlay();
      }
    }, 5000); // 每5秒切换

    return () => clearInterval(timer);
  }, [isPlaying, totalSlides]);

  const CurrentSlideComponent = slides[currentSlide];

  return (
    <div className="w-screen h-screen overflow-hidden bg-black relative">
      <ProgressBar />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="w-full h-full"
        >
          <CurrentSlideComponent />
        </motion.div>
      </AnimatePresence>

      <Navigation />
    </div>
  );
}
