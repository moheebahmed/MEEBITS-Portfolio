import CaseNav from "@/components/CaseNav";
import HeroSection from "@/components/HeroSection";
import CaseSection from "@/components/CaseSection";
import MediaStrip from "@/components/MediaStrip";
import StatsSection from "@/components/StatsSection";
import HighlightsSection from "@/components/HighlightsSection";
import CaseFooter from "@/components/CaseFooter";
import { portfolioData } from "@/data/portfolioData";


// Import images
import meebitsConcept from "@/assets/meebits-concept.jpg";
import meebitsTurnon from "@/assets/meebits-turnon.jpg";
import meebitsHero from "@/assets/meebits-hero.jpg";
import meebitsSpace from "@/assets/meebits-space.jpg";
import meebitsMoods from "@/assets/meebits-moods.jpg";
import meebitsTech from "@/assets/meebits-tech.jpg";

// Map image paths to actual imports
const imageMap: Record<string, string> = {
  "/src/assets/meebits-concept.jpg": meebitsConcept,
  "/src/assets/meebits-turnon.jpg": meebitsTurnon,
  "/src/assets/meebits-hero.jpg": meebitsHero,
  "/src/assets/meebits-space.jpg": meebitsSpace,
  "/src/assets/meebits-moods.jpg": meebitsMoods,
  "/src/assets/meebits-tech.jpg": meebitsTech,
};

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <CaseNav 
        logo={portfolioData.navigation.logo}
        tagline={portfolioData.navigation.tagline}
        backLink={portfolioData.navigation.backLink}
      />
      
      <HeroSection 
        title={portfolioData.hero.title}
        subtitle={portfolioData.hero.subtitle}
        image={imageMap[portfolioData.hero.image]}
        imageAlt={portfolioData.hero.imageAlt}
      />

      {/* First 2 sections */}
      {portfolioData.sections.slice(0, 2).map((section) => (
        <CaseSection
          key={section.id}
          number={section.number}
          label={section.label}
          title={section.title}
          description={section.description}
          quote={section.quote}
          imageSrc={imageMap[section.image]}
          imageAlt={section.imageAlt}
          imageCaption={section.imageCaption}
          reverse={section.reverse}
          fullWidth={section.fullWidth}
        />
      ))}

      {/* Stats Section */}
      <StatsSection stats={portfolioData.stats} />

      <MediaStrip
        images={portfolioData.mediaStrip.images.map(img => ({
          src: imageMap[img.src],
          alt: img.alt
        }))}
      />

      {/* Remaining sections */}
      {portfolioData.sections.slice(2).map((section) => (
        <CaseSection
          key={section.id}
          number={section.number}
          label={section.label}
          title={section.title}
          description={section.description}
          quote={section.quote}
          imageSrc={imageMap[section.image]}
          imageAlt={section.imageAlt}
          imageCaption={section.imageCaption}
          reverse={section.reverse}
          fullWidth={section.fullWidth}
        />
      ))}

      {/* Highlights Section */}
      <HighlightsSection 
        title={portfolioData.highlights.title}
        subtitle={portfolioData.highlights.subtitle}
        description={portfolioData.highlights.description}
        highlights={portfolioData.highlights.items}
      />

      <CaseFooter 
        locations={portfolioData.footer.locations}
        contact={portfolioData.footer.contact}
        company={portfolioData.footer.company}
        social={portfolioData.footer.social}
      />
    </div>
  );
};

export default Index;
