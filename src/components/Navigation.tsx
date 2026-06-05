import { motion } from 'framer-motion';
import { usePresentationStore } from '@/store/presentationStore';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

export function Navigation() {
  const { currentSlide, totalSlides, isPlaying, nextSlide, prevSlide, togglePlay } = usePresentationStore();

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4">
      {/* 进度指示器 */}
      <div className="flex items-center gap-2">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <button
            key={index}
            onClick={() => usePresentationStore.getState().goToSlide(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'w-8 bg-[#E60012]'
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>

      {/* 控制按钮 */}
      <div className="flex items-center gap-2 ml-4">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="w-10 h-10 rounded-full bg-white/90 shadow-lg flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-gray-700" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={togglePlay}
          className="w-12 h-12 rounded-full bg-[#E60012] shadow-lg flex items-center justify-center hover:bg-[#CC0010] transition-colors"
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 text-white" />
          ) : (
            <Play className="w-5 h-5 text-white ml-0.5" />
          )}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={nextSlide}
          disabled={currentSlide === totalSlides - 1}
          className="w-10 h-10 rounded-full bg-white/90 shadow-lg flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-gray-700" />
        </motion.button>
      </div>

      {/* 页码 */}
      <div className="ml-4 text-sm font-medium text-gray-600">
        {currentSlide + 1} / {totalSlides}
      </div>
    </div>
  );
}
