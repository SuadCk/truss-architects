import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Lightbox({ images, currentIndex, isOpen, onClose, setCurrentIndex }) {
  // Prevent background scrolling while open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Bind keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, currentIndex, images]);

  if (!isOpen || !images || images.length === 0) return null;

  const handlePrev = (e) => {
    e?.stopPropagation();
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-100 flex items-center justify-center bg-charcoal-deep/95 backdrop-blur-md p-4 cursor-zoom-out"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-white hover:text-gold transition-colors bg-charcoal-light/50 border border-white/10 hover:border-gold cursor-pointer z-100"
          aria-label="Close lightbox"
        >
          <X size={24} />
        </button>

        {/* Counter */}
        <div className="absolute top-6 left-6 text-xs uppercase tracking-widest text-concrete font-light">
          {currentIndex + 1} / {images.length}
        </div>

        {/* Prev Button */}
        {images.length > 1 && (
          <button
            onClick={handlePrev}
            className="absolute left-4 md:left-8 p-3 text-white hover:text-gold border border-white/10 hover:border-gold bg-charcoal-light/35 hover:bg-charcoal-light cursor-pointer transition-luxury z-90"
            aria-label="Previous image"
          >
            <ChevronLeft size={24} />
          </button>
        )}

        {/* Main Image Container */}
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl max-h-[80vh] flex items-center justify-center relative pointer-events-none select-none"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={images[currentIndex]}
            alt={`Architectural detail view ${currentIndex + 1}`}
            className="max-w-full max-h-[80vh] object-contain border border-white/5 pointer-events-auto"
          />
        </motion.div>

        {/* Next Button */}
        {images.length > 1 && (
          <button
            onClick={handleNext}
            className="absolute right-4 md:right-8 p-3 text-white hover:text-gold border border-white/10 hover:border-gold bg-charcoal-light/35 hover:bg-charcoal-light cursor-pointer transition-luxury z-90"
            aria-label="Next image"
          >
            <ChevronRight size={24} />
          </button>
        )}

        {/* Informative footer */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xxs uppercase tracking-widest text-concrete/60 font-light hidden md:block">
          Use Left/Right arrow keys to navigate. ESC to close.
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
