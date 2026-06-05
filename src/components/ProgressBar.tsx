import { motion } from 'framer-motion';
import { usePresentationStore } from '@/store/presentationStore';

export function ProgressBar() {
  const { currentSlide, totalSlides } = usePresentationStore();
  const progress = ((currentSlide + 1) / totalSlides) * 100;

  return (
    <div className="fixed top-0 left-0 right-0 h-1 bg-gray-200 z-50">
      <motion.div
        className="h-full bg-[#E60012]"
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      />
    </div>
  );
}
