import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface MediaStripProps {
  images: { src: string; alt: string }[];
}

const MediaStrip = ({ images }: MediaStripProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-play functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="py-6 sm:py-8 md:py-12 w-full overflow-hidden">
      <div className="relative w-full px-4 sm:px-6 md:px-8 lg:px-16 max-w-7xl mx-auto animate-in fade-in duration-500">
        {/* Main slider container */}
        <div className="relative w-full overflow-hidden border border-border">
          <div
            className="flex w-full transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {images.map((img, i) => (
              <div
                key={i}
                className="min-w-full w-full h-[40vh] sm:h-[50vh] md:h-[60vh] lg:h-[70vh] flex-shrink-0"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            ))}
          </div>

          {/* Navigation arrows - hidden on mobile and tablet */}
          <button
            onClick={prevSlide}
            className="hidden lg:flex absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-background/90 backdrop-blur-sm border border-primary/30 items-center justify-center hover:bg-primary/20 hover:border-primary/60 transition-all group z-10"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
          </button>

          <button
            onClick={nextSlide}
            className="hidden lg:flex absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-background/90 backdrop-blur-sm border border-primary/30 items-center justify-center hover:bg-primary/20 hover:border-primary/60 transition-all group z-10"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
          </button>

          {/* Slide counter - hidden on mobile and tablet */}
          <div className="hidden lg:block absolute top-4 right-4 bg-background/90 backdrop-blur-sm border border-primary/30 px-4 py-2 z-10">
            <span className="font-pixel text-pixel-md text-primary tracking-wider">
              {String(currentIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Dots navigation */}
        <div className="flex justify-center gap-1.5 md:gap-2 lg:gap-3 mt-3 md:mt-4 lg:mt-5">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className={`rounded-full transition-all duration-300 ${
                i === currentIndex
                  ? "w-2 h-2 md:w-2.5 md:h-2.5 lg:w-3 lg:h-3 bg-primary shadow-md shadow-primary/50"
                  : "w-1.5 h-1.5 md:w-2 md:h-2 lg:w-2.5 lg:h-2.5 bg-primary/40 hover:bg-primary/60"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MediaStrip;
