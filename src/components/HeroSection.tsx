interface HeroSectionProps {
  title?: string;
  subtitle?: string;
  image?: string;
  imageAlt?: string;
}

const HeroSection = ({ 
  title = "Meebits", 
  subtitle = "Case Study",
  image = "/src/assets/meebits-hero.jpg",
  imageAlt = "Hero image"
}: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover animate-in fade-in duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/10" />
      </div>

      {/* Title */}
      <div className="relative z-10 px-4 sm:px-8 md:px-16 pb-12 sm:pb-16 md:pb-24">
        <h1 className="font-display text-hero leading-[0.85] tracking-tight text-foreground glow-text break-words animate-in slide-in-from-bottom-10 duration-700">
          {title}
        </h1>

        <div className="mt-4 sm:mt-6 md:mt-8 flex items-center gap-2 sm:gap-4 animate-in fade-in duration-500 delay-300">
          <span className="w-8 sm:w-12 h-[2px] gradient-border" />
          <p className="font-pixel text-pixel-md text-primary tracking-widest uppercase">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 right-4 sm:right-6 md:right-8 z-10 animate-bounce">
        <div className="flex flex-col items-center gap-2">
          <span className="font-pixel text-pixel-xs text-primary/60 tracking-widest uppercase rotate-90 origin-center">
            Scroll
          </span>
          <span className="w-[2px] h-6 sm:h-8 bg-primary/30" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
