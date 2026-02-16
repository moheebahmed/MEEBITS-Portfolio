import { useRef, useEffect, useState } from "react";

interface CaseSectionProps {
  number: string;
  label: string;
  title: string;
  description: string;
  quote?: string;
  imageSrc: string;
  imageAlt: string;
  imageCaption?: string;
  reverse?: boolean;
  fullWidth?: boolean;
}

const CaseSection = ({
  number,
  label,
  title,
  description,
  quote,
  imageSrc,
  imageAlt,
  imageCaption,
  reverse = false,
  fullWidth = false,
}: CaseSectionProps) => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <section ref={ref} className="py-12 sm:py-16 md:py-24 lg:py-40 px-4 sm:px-6 md:px-8 lg:px-16">
      {/* Section number & label */}
      <div className={`flex items-center gap-2 sm:gap-4 mb-4 sm:mb-6 transition-all duration-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-5'}`}>
        <span className="font-pixel text-section-number text-primary/40">
          {number}
        </span>
        <div className="h-[1px] w-8 bg-primary/20" />
        <span className="font-body text-label tracking-[0.3em] uppercase text-muted-foreground">
          {label}
        </span>
      </div>

      {/* Title */}
      <h2 className={`font-display text-section-title text-foreground mb-8 sm:mb-10 md:mb-12 max-w-4xl break-words leading-[1.1] transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {title}
      </h2>

      {/* Content grid */}
      <div className={`grid gap-8 sm:gap-10 md:gap-12 lg:gap-20 ${
        fullWidth
          ? "grid-cols-1"
          : reverse
          ? "grid-cols-1 lg:grid-cols-[1fr_1.2fr]"
          : "grid-cols-1 lg:grid-cols-[1.2fr_1fr]"
      }`}>
        {/* Text content */}
        <div className={`space-y-6 sm:space-y-8 ${reverse ? "lg:order-2" : ""} transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="font-body text-body-lg leading-relaxed text-muted-foreground max-w-xl">
            {description}
          </p>

          {quote && (
            <blockquote className="relative border-l-2 border-primary pl-4 sm:pl-6 py-2">
              <p className="font-body text-quote italic text-foreground/80 leading-relaxed">
                {quote}
              </p>
            </blockquote>
          )}
        </div>

        {/* Image */}
        <figure className={`${reverse ? "lg:order-1" : ""} transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="overflow-hidden border border-border group relative">
            <img
              src={imageSrc}
              alt={imageAlt}
              className={`w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105 ${
                fullWidth ? "max-h-[50vh] sm:max-h-[60vh] md:max-h-[70vh]" : "aspect-[4/3]"
              }`}
            />
            <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/20 transition-colors duration-500 pointer-events-none" />
          </div>
          {imageCaption && (
            <figcaption className="mt-3 sm:mt-4 font-pixel text-pixel-xs text-muted-foreground tracking-wide uppercase">
              {imageCaption}
            </figcaption>
          )}
        </figure>
      </div>
    </section>
  );
};

export default CaseSection;
