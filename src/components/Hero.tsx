import { useEffect, useState } from "react";
import nebula from "@/assets/almavue-nebula.webp.asset.json";
import galaxy from "@/assets/almavue-galaxy.webp.asset.json";
import earth from "@/assets/almavue-earth.webp.asset.json";
import teamCall from "@/assets/almavue-team-call.webp.asset.json";
import classroom from "@/assets/almavue-classroom.webp.asset.json";

const heroImages = [nebula.url, galaxy.url, earth.url, teamCall.url, classroom.url];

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
    <section id="home" className="relative min-h-screen overflow-hidden">
      {/* Two layers allow the next photo to load before its crossfade. */}
      <div className="absolute inset-0 overflow-hidden bg-background" aria-hidden="true">
        <img
          key={currentIndex}
          src={heroImages[currentIndex]}
          alt=""
          loading="eager"
          decoding="async"
          className={`hero-image-drift hero-image-crossfade absolute inset-0 h-full w-full object-cover ${
            isFading ? "opacity-0" : "opacity-100"
          }`}
        />
        <img
          key={nextIndex}
          src={heroImages[nextIndex]}
          alt=""
          loading="eager"
          decoding="async"
          className={`hero-image-crossfade absolute inset-0 h-full w-full object-cover ${
            isFading ? "hero-image-drift opacity-100" : "opacity-0"
          }`}
        />
      </div>
    </section>
  );
};

export default Hero;
