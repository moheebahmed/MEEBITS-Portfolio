import { useRef, useEffect, useState } from "react";

interface CaseFooterProps {
  locations?: string[];
  contact?: {
    heading: string;
    description: string;
    email: string;
  };
  company?: {
    name: string;
    description: string;
  };
  social?: Array<{ name: string; url: string }>;
}

const CaseFooter = ({ 
  locations = ["Chicago", "Amsterdam", "Paris"],
  contact = {
    heading: "Contact us",
    description: "We'd love to hear from you",
    email: "biz@dogstudio.be"
  },
  company = {
    name: "Dogstudio",
    description: "A multidisciplinary creative studio at the intersection of art, design and technology."
  },
  social = [
    { name: "Fb", url: "#" },
    { name: "Ins", url: "#" },
    { name: "Dri", url: "#" },
    { name: "Tw", url: "#" }
  ]
}: CaseFooterProps) => {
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
    <footer ref={ref} className="bg-navy-deep py-12 sm:py-16 md:py-24 lg:py-32 px-4 sm:px-6 md:px-8 lg:px-16 pixel-grid">
      <div className={`max-w-6xl mx-auto transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {/* Locations */}
        <div className="flex flex-wrap gap-4 sm:gap-6 mb-10 sm:mb-12 md:mb-16">
          {locations.map((city, i) => (
            <h3
              key={city}
              className="font-display text-footer-city text-foreground cursor-default hover:text-accent hover:scale-105 transition-all"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {city} <span className="text-primary">.</span>
            </h3>
          ))}
        </div>

        <h4 className="font-display text-footer-heading text-foreground mb-3 sm:mb-4">
          {contact.heading}
        </h4>
        <p className="font-body text-body-md text-muted-foreground mb-2">
          {contact.description}
        </p>
        <a
          href={`mailto:${contact.email}`}
          className="font-body text-body-md text-primary hover:text-accent hover:scale-105 inline-block transition-all break-all"
        >
          {contact.email}
        </a>

        <div className="border-t border-border mt-10 sm:mt-12 md:mt-16 pt-8 sm:pt-10 md:pt-12 flex flex-col md:flex-row justify-between gap-6 sm:gap-8">
          <div>
            <p className="font-display text-footer-company text-foreground mb-2">
              {company.name}
            </p>
            <p className="font-body text-body-md text-muted-foreground max-w-md">
              {company.description}
            </p>
          </div>

          <div className="flex gap-4 sm:gap-6">
            {social.map((item) => (
              <a
                key={item.name}
                href={item.url}
                className="font-pixel text-pixel-sm text-muted-foreground hover:text-primary hover:scale-125 hover:-translate-y-1 transition-all"
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default CaseFooter;
