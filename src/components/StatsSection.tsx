import { useRef, useEffect, useState } from "react";

interface Stat {
  value: string;
  label: string;
  description: string;
}

interface StatsSectionProps {
  stats?: Stat[];
}

const StatsSection = ({ 
  stats = [
    { value: "20K+", label: "Unique Characters", description: "Each Meebit is one-of-a-kind" },
    { value: "13", label: "Mood Variations", description: "Express your personality" },
    { value: "60fps", label: "Performance", description: "Smooth WebGL rendering" },
    { value: "3", label: "Animation Modes", description: "Dynamic character movement" }
  ]
}: StatsSectionProps) => {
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
    <section ref={ref} className="py-12 sm:py-16 md:py-24 lg:py-32 px-4 sm:px-6 md:px-8 lg:px-16 bg-muted/10">
      <div className="max-w-7xl mx-auto">
        <div className={`text-center mb-8 sm:mb-12 md:mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="font-pixel text-pixel-xs sm:text-label text-primary/40 tracking-widest uppercase block mb-2">
            By The Numbers
          </span>
          <h2 className="font-display text-section-title text-foreground mt-2 sm:mt-4 px-4">
            Project Impact
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 lg:gap-12">
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`text-center group transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="border border-border p-4 sm:p-6 md:p-8 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 h-full flex flex-col justify-center">
                <div className="font-display text-[2.5rem] sm:text-[3rem] md:text-[4rem] lg:text-[5rem] text-primary mb-2 sm:mb-3 group-hover:scale-110 transition-transform duration-300 leading-none">
                  {stat.value}
                </div>
                <div className="font-pixel text-[8px] sm:text-pixel-xs text-foreground tracking-widest uppercase mb-2 break-words">
                  {stat.label}
                </div>
                <p className="font-body text-[12px] sm:text-body-md text-muted-foreground leading-relaxed">
                  {stat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
