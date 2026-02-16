// Portfolio data - edit this file to update content
export const portfolioData = {
  hero: {
    title: "Meebits",
    subtitle: "Case Study",
    image: "/src/assets/meebits-hero.jpg",
    imageAlt: "Meebits voxel characters dancing on stage"
  },

  navigation: {
    logo: "Meebits",
    tagline: "VOXEL COLLECTION",
    backLink: {
      text: "← All our cases",
      url: "#"
    }
  },

  sections: [
    {
      id: 1,
      number: "/01",
      label: "The Experience",
      title: "Creative Concept",
      description: "As we started discussing, experimenting, and mumbling about voxels in our sleep, our challenge became clear: design a flexible, extensible website that can support a wide range of future use cases – all while keeping the Meebit the primary focus, and championing the Meebit community.",
      quote: "Inspired by the Yuga Labs team's preceding media campaign and poster design, we built the foundation of the platform on quirkiness and boldness.",
      image: "/src/assets/meebits-concept.jpg",
      imageAlt: "Meebits character selection interface",
      imageCaption: "Creative concept and character design",
      reverse: false
    },
    {
      id: 2,
      number: "/02",
      label: "The Interaction",
      title: "Turn Mee On",
      description: "As a first step, we created two levels of zoom triggered by an in-your-face ON/OFF button leading to the most recently released phase. In MB 1.1, the ON switch transformed the Meebits from static 3D models into the lively, animated characters they were always meant to be.",
      image: "/src/assets/meebits-turnon.jpg",
      imageAlt: "Meebit ON/OFF toggle interface",
      imageCaption: "The interactive ON/OFF experience",
      reverse: true
    },
    {
      id: 3,
      number: "/03",
      label: "First Release",
      title: "MB 1.1: Space To Play",
      description: "When imagining Meebits breaking out, coming to life, and exploring the world around them, we couldn't help but see them being front and center on the big scene, never alone, always together having fun and, most of all, being unapologetically themselves. We gave the Meebits three snappy and fun animation modes, placing the characters into different environments either alone or with friends.",
      image: "/src/assets/meebits-space.jpg",
      imageAlt: "Meebits characters dancing together on stage",
      imageCaption: "Space to play — MB 1.1",
      reverse: false
    },
    {
      id: 4,
      number: "/04",
      label: "Second Release",
      title: "MB 1.2: Moods for Days",
      description: "For MB 1.2, we wanted to give users even more ways to reflect their unique personalities and feelings through their collection. We released 13 selectable moods for the Meebits, ranging from 'Chill' to 'Spicy' and everything in between. Each mood was presented with its own 8-bit-inspired background and custom animations.",
      quote: "What's the point in looking good if you can't show off? After applying a mood, owners can head to the 'Snap Pic' area for a Meebit photoshoot.",
      image: "/src/assets/meebits-moods.jpg",
      imageAlt: "Meebit selfie mode with mood selection",
      imageCaption: "Moods for days — MB 1.2",
      reverse: true
    },
    {
      id: 5,
      number: "/05",
      label: "Under The Hood",
      title: "Technical Challenges",
      description: "We decided to leverage the Mixamo animation catalog to have quick access to an extensive variety of animations for the Meebits. In order to make this work, we had to deeply re-engineer big chunks of our framework to integrate .glTF-based rigged assets, as well as our character manager, animation interpolation engine, loading management and skin modifiers. All running on a custom OGL WebGL micro-framework.",
      image: "/src/assets/meebits-tech.jpg",
      imageAlt: "Technical 3D wireframe and code",
      imageCaption: "WebGL rendering engine",
      fullWidth: true,
      reverse: false
    }
  ],

  mediaStrip: {
    images: [
      {
        src: "/src/assets/meebits-turnon.jpg",
        alt: "Meebit ON/OFF toggle interface"
      },
      {
        src: "/src/assets/meebits-hero.jpg",
        alt: "Meebits voxel characters dancing on stage"
      },
      {
        src: "/src/assets/meebits-concept.jpg",
        alt: "Meebits character selection interface"
      }
    ]
  },

  stats: [
    { value: "20K+", label: "Unique Characters", description: "Each Meebit is one-of-a-kind" },
    { value: "13", label: "Mood Variations", description: "Express your personality" },
    { value: "60fps", label: "Performance", description: "Smooth WebGL rendering" },
    { value: "3", label: "Animation Modes", description: "Dynamic character movement" }
  ],

  highlights: {
    title: "Key Features",
    subtitle: "Highlights",
    description: "Innovative solutions that brought the Meebits platform to life and created an engaging user experience.",
    items: [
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
  },

  footer: {
    locations: ["Chicago", "Amsterdam", "Paris"],
    contact: {
      heading: "Contact us",
      description: "We'd love to hear from you",
      email: "biz@dogstudio.be"
    },
    company: {
      name: "Dogstudio",
      description: "A multidisciplinary creative studio at the intersection of art, design and technology."
    },
    social: [
      { name: "Fb", url: "#" },
      { name: "Ins", url: "#" },
      { name: "Dri", url: "#" },
      { name: "Tw", url: "#" }
    ]
  }
};
