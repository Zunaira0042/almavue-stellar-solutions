import { useEffect, useState } from "react";

export interface MissionFocusImage {
  src: string;
  alt: string;
}

interface MissionFocusCardProps {
  title: string;
  description: string;
  images: MissionFocusImage[];
}

const IMAGE_INTERVAL = 5600;

const MissionFocusCard = ({ title, description, images }: MissionFocusCardProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || images.length < 2) return;

    const interval = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % images.length);
    }, IMAGE_INTERVAL);

    return () => window.clearInterval(interval);
  }, [images.length, prefersReducedMotion]);

  return (
    <article className="space-y-5">
      <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-border/50 bg-muted">
        {images.map((image, index) => (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            aria-hidden={index !== activeIndex}
            loading="lazy"
            decoding="async"
            className={`mission-focus-image ${index === activeIndex ? "mission-focus-image--active" : "mission-focus-image--inactive"}`}
          />
        ))}
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-semibold text-foreground md:text-2xl">{title}</h3>
        <p className="max-w-prose leading-relaxed text-foreground/75">{description}</p>
      </div>
    </article>
  );
};

export default MissionFocusCard;