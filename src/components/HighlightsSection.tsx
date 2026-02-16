import { useRef, useEffect, useState } from "react";

interface Highlight {
  icon: string;
  title: string;
  description: string;
}

interface HighlightsSectionProps {
  title?: string;
  subtitle?: string;
  description?: string;
  highlights?: Highlight[];
}

const HighlightsSection = ({ 
  title = "Key Features",
  subtitle = "Highlights",
  description = "Innovative solutions that brought the Meebits platform to life and created an engaging user experience.",
  highlights = [
    {
      icon: "🎨",
      title: "Dynamic Customization",
      description: "13 unique mood variations allowing owners to express their Meebit's personality with custom animations and 8-bit inspired backgrounds."
    },
    {
      icon: "⚡",
      title: "Real-Time 3D Rendering",
      description: "Custom WebGL engine delivering smooth 60fps performance across all devices with optimized loading and rendering."
    },
    {
      icon: "🎭",
      title: "Interactive Animations",
      description: "Three distinct animation modes placing Meebits in different environments, from solo performances to group celebrations."
    },
    {
      icon: "📸",
      title: "Snap & Share",
      description: "Built-in photoshoot feature allowing owners to capture and share their customized Meebits with the community."
    },
    {
      icon: "🔗",
      title: "Blockchain Integration",
      description: "Seamless Ethereum blockchain verification ensuring authentic ownership and secure NFT transactions."
    },
    {
      icon: "🎯",
      title: "Community First",
      description: "Platform designed with community feedback, supporting 20,000+ unique characters with individual personalities."
    }
  ]
}: HighlightsSectionProps) => {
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
    <section ref={ref} className="py-12 sm:py-16 md:py-24 lg:py-32 px-4 sm:px-6 md:px-8 lg:px-16 bg-gradient-to-b from-background to-muted/10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-8 sm:mb-12 md:mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center justify-center gap-2 sm:gap-4 mb-3 sm:mb-4">
            <div className="h-[1px] w-8 sm:w-12 bg-primary/20" />
            <span className="font-pixel text-[8px] sm:text-label text-primary/40 tracking-widest uppercase">
              {subtitle}
            </span>
            <div className="h-[1px] w-8 sm:w-12 bg-primary/20" />
          </div>
          <h2 className="font-display text-section-title text-foreground mb-4 sm:mb-6 px-4">
            {title}
          </h2>
          <p className="font-body text-[14px] sm:text-body-lg text-muted-foreground max-w-3xl mx-auto px-4 leading-relaxed">
            {description}
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {highlights.map((highlight, i) => (
            <div
              key={i}
              className={`group border border-border p-5 sm:p-6 md:p-8 hover:border-primary/50 hover:bg-primary/5 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Icon */}
              <div className="text-4xl sm:text-5xl mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                {highlight.icon}
              </div>

              {/* Title */}
              <h3 className="font-display text-[20px] sm:text-footer-heading text-foreground mb-2 sm:mb-3 group-hover:text-primary transition-colors leading-tight">
                {highlight.title}
              </h3>

              {/* Description */}
              <p className="font-body text-[13px] sm:text-body-md text-muted-foreground leading-relaxed">
                {highlight.description}
              </p>

              {/* Decorative line */}
              <div className="mt-3 sm:mt-4 h-[2px] w-0 bg-primary group-hover:w-8 sm:group-hover:w-12 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HighlightsSection;
