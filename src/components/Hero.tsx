import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import nebula from "@/assets/almavue-nebula.webp.asset.json";
import galaxy from "@/assets/almavue-galaxy.webp.asset.json";
import earth from "@/assets/almavue-earth.webp.asset.json";
import teamCall from "@/assets/almavue-team-call.webp.asset.json";
import classroom from "@/assets/almavue-classroom.webp.asset.json";

const heroImages = [
  { src: nebula.url, alt: "A vivid nebula in deep space" },
  { src: galaxy.url, alt: "A luminous spiral galaxy" },
  { src: earth.url, alt: "Earth viewed from space" },
  { src: teamCall.url, alt: "Almavue team members on a video call" },
  { src: classroom.url, alt: "A teacher speaking with students in a classroom" },
];

const HOLD_DURATION = 5800;
const FADE_DURATION = 1800;

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(1);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    let holdTimeout = 0;
    let fadeTimeout = 0;
    let isCancelled = false;

    const scheduleTransition = () => {
      holdTimeout = window.setTimeout(() => {
        setIsFading(true);
        fadeTimeout = window.setTimeout(() => {
          if (isCancelled) return;

          setCurrentIndex((index) => (index + 1) % heroImages.length);
          setNextIndex((index) => (index + 1) % heroImages.length);
          setIsFading(false);
          scheduleTransition();
        }, FADE_DURATION);
      }, HOLD_DURATION);
    };

    scheduleTransition();

    return () => {
      isCancelled = true;
      window.clearTimeout(holdTimeout);
      window.clearTimeout(fadeTimeout);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Two layers allow the next photo to load before its crossfade. */}
      <div className="absolute inset-0 overflow-hidden bg-background" aria-hidden="true">
        <img
          key={currentIndex}
          src={heroImages[currentIndex].src}
          alt=""
          loading="eager"
          decoding="async"
          className={`hero-image-drift absolute inset-0 h-full w-full object-cover transition-opacity duration-[1800ms] ease-in-out ${
            isFading ? "opacity-0" : "opacity-100"
          }`}
        />
        <img
          key={nextIndex}
          src={heroImages[nextIndex].src}
          alt=""
          loading="eager"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1800ms] ease-in-out ${
            isFading ? "hero-image-drift opacity-100" : "opacity-0"
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/35 via-background/45 to-background/80" />
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-2 h-2 bg-accent rounded-full animate-pulse" />
        <div className="absolute top-40 right-32 w-1 h-1 bg-electric rounded-full animate-pulse delay-700" />
        <div className="absolute bottom-32 left-1/4 w-1.5 h-1.5 bg-accent rounded-full animate-pulse delay-1000" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-card/50 backdrop-blur-sm border border-accent/20 rounded-full px-4 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">Innovation Beyond Earth</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
            Building the  {" "}
            <span className="bg-gradient-accent bg-clip-text text-transparent">
              Future
            </span>
            {" "} Through Innovation 
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-foreground/80 mb-12 max-w-3xl mx-auto leading-relaxed">
 Almavue is a technology company creating digital experiences that advance education, improve wellbeing, inspire exploration, and deliver meaningful solutions for communities worldwide.          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 md:gap-8 mt-10 md:mt-12">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">30+</div>
              <div className="text-silver text-xs sm:text-sm md:text-base">Global Experts</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-electric mb-2">7+</div>
              <div className="text-silver text-xs sm:text-sm md:text-base">Foucs Areas</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">10+</div>
              <div className="text-silver text-xs sm:text-sm md:text-base">Countries Reached</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-accent/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-accent rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
