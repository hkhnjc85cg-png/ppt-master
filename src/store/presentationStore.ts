import { create } from 'zustand';

interface PresentationState {
  currentSlide: number;
  totalSlides: number;
  isPlaying: boolean;
  nextSlide: () => void;
  prevSlide: () => void;
  goToSlide: (index: number) => void;
  togglePlay: () => void;
}

export const usePresentationStore = create<PresentationState>((set, get) => ({
  currentSlide: 0,
  totalSlides: 7,
  isPlaying: false,
  nextSlide: () => {
    const { currentSlide, totalSlides } = get();
    if (currentSlide < totalSlides - 1) {
      set({ currentSlide: currentSlide + 1 });
    }
  },
  prevSlide: () => {
    const { currentSlide } = get();
    if (currentSlide > 0) {
      set({ currentSlide: currentSlide - 1 });
    }
  },
  goToSlide: (index: number) => {
    const { totalSlides } = get();
    if (index >= 0 && index < totalSlides) {
      set({ currentSlide: index });
    }
  },
  togglePlay: () => {
    set((state) => ({ isPlaying: !state.isPlaying }));
  },
}));
