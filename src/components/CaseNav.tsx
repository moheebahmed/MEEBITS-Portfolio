interface CaseNavProps {
  logo?: string;
  tagline?: string;
  backLink?: {
    text: string;
    url: string;
  };
}

const CaseNav = ({ 
  logo = "Meebits", 
  tagline = "VOXEL COLLECTION",
  backLink = { text: "← All our cases", url: "#" }
}: CaseNavProps) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6 backdrop-blur-sm bg-background/50 animate-in fade-in slide-in-from-top-4 duration-500">
      <a
        href="/"
        className="flex items-center gap-2 sm:gap-3 group hover:scale-105 transition-transform"
      >
        {/* Meebits voxel logo */}
        <div className="relative w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center flex-shrink-0">
          {/* Voxel blocks */}
          <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-[2px] p-1">
            <div className="bg-primary rounded-[1px]"></div>
            <div className="bg-primary rounded-[1px]"></div>
            <div className="bg-primary rounded-[1px]"></div>
            <div className="bg-primary/70 rounded-[1px]"></div>
            <div className="bg-accent rounded-[1px]"></div>
            <div className="bg-primary/70 rounded-[1px]"></div>
            <div className="bg-primary/50 rounded-[1px]"></div>
            <div className="bg-primary/70 rounded-[1px]"></div>
            <div className="bg-primary/50 rounded-[1px]"></div>
          </div>
          {/* Glow effect */}
          <div className="absolute inset-0 bg-primary/20 blur-md group-hover:bg-primary/30 transition-all"></div>
        </div>
        
        <div className="flex flex-col">
          <span className="font-display text-nav-logo tracking-wider text-primary uppercase leading-none group-hover:text-accent transition-colors">
            {logo}
          </span>
          <span className="font-pixel text-pixel-xs text-muted-foreground tracking-wide">
            {tagline}
          </span>
        </div>
      </a>

      <nav className="hidden md:flex items-center gap-8">
        <a
          href={backLink.url}
          className="font-body text-body-md text-primary/70 hover:text-primary hover:-translate-x-1 transition-all"
        >
          {backLink.text}
        </a>
        <button
          className="flex flex-col gap-1.5 group hover:scale-110 active:scale-95 transition-transform"
          aria-label="Menu"
        >
          <span className="block w-6 h-0.5 bg-primary group-hover:w-7 transition-all" />
          <span className="block w-6 h-0.5 bg-primary group-hover:w-7 transition-all" />
        </button>
      </nav>
    </header>
  );
};

export default CaseNav;
