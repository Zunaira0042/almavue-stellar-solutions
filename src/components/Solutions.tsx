
import { useEffect, useState } from "react";

import {
  ExternalLink,
  Quote,
  Star,
  Play,
} from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

import trecyPhoto from "@/assets/testimonials/trecy.png";
import japhethPhoto from "@/assets/testimonials/japheth.png";
import praisePhoto from "@/assets/testimonials/praise.png";

type Testimonial = {
  name: string;
  role: string;
  organisation: string;
  rating: number;
  review: string;
  photo?: string;
  link?: string;
  video?: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Trecy Ingutia",
    role: "Project Manager",
    organisation: "Kabila La Vijana",
    rating: 5,
    review:
      "Almavue created a meaningful space where young people felt heard, supported, and inspired. The conversations brought hope, strengthened resilience, and encouraged us to continue building safe spaces where youth can openly discuss mental health.",
    photo: trecyPhoto,
    link: "https://www.linkedin.com/in/ingutia-trecy-128659224/",
    video: "https://www.linkedin.com/feed/update/urn:li:activity:7475884274974556162/",
  },
  {
    name: "Japheth Ambui",
    role: "President",
    organisation: "Kabila La Vijana",
    rating: 5,
    review:
      "This discussion encouraged honest conversations around mental health while empowering young people with confidence, resilience, and the courage to seek support whenever they need it.",
    photo: japhethPhoto,
    link: "https://www.linkedin.com/in/japheth-ombui-63955b283/",
    video: "https://www.linkedin.com/feed/update/urn:li:activity:7475486978520821760/",
  },
  {
    name: "Praise Samson",
    role: "CEO",
    organisation: "Mind & Body Matters",
    rating: 5,
    review:
      "Thank you for the time, perspective, and psychologists you brought to make this conversation happen. You helped move beyond general awareness to the real experiences and challenges young people navigate.",
    photo: praisePhoto,
    link: "https://www.linkedin.com/in/praise-samson-259a5626a/",
    video: "https://www.linkedin.com/feed/update/urn:li:activity:7526923758998102016/",
  },
];

const Testimonials = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [isPaused, setIsPaused] = useState(false);

  // Automatically move to the next testimonial every 5 seconds.
  useEffect(() => {
    if (!api || isPaused || testimonials.length < 2) return;

    const interval = window.setInterval(() => {
      api.scrollNext();
    }, 5000);

    return () => window.clearInterval(interval);
  }, [api, isPaused]);

  return (
    <section
      id="testimonials"
      className="bg-background py-20 md:py-24 overflow-hidden"
    >
      <div className="container mx-auto px-4">

        {/* Section Heading */}
        <div className="mb-12 text-center md:mb-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            Voices & Experiences
          </p>

          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            Stories That Matter
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            Real reflections from people who have experienced our
            conversations, initiatives, and community activities.
          </p>
        </div>

        {/* Auto-Rotating Testimonials */}
        <div
          className="relative mx-auto max-w-7xl px-9 md:px-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: true,
              duration: 35,
            }}
            className="w-full"
            aria-label="Almavue testimonials"
          >
            <CarouselContent className="items-stretch">
              {testimonials.map((testimonial, index) => (
                <CarouselItem
                  key={`${testimonial.name}-${index}`}
                  className="basis-full sm:basis-1/2 xl:basis-1/3"
                >
                  <article className="flex h-full min-h-[390px] flex-col rounded-xl border border-border/70 bg-card p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg md:p-7">

                    {/* Quote and Rating */}
                    <div className="mb-5 flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                        <Quote className="h-5 w-5" />
                      </span>

                      <div
                        className="flex items-center gap-1"
                        aria-label={`${testimonial.rating} out of 5 stars`}
                      >
                        {Array.from(
                          { length: testimonial.rating },
                          (_, i) => (
                            <Star
                              key={i}
                              className="h-4 w-4 fill-accent text-accent"
                            />
                          )
                        )}
                      </div>
                    </div>

                    {/* Review */}
                    <p className="flex-1 text-sm leading-7 text-foreground/80 md:text-base line-clamp-5">
                      “{testimonial.review}”
                    </p>

                    {/* Person Details */}
                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-border/70 pt-5">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-border bg-accent/10">
                          {testimonial.photo ? (
                            <img
                              src={testimonial.photo}
                              alt={testimonial.name}
                              className="h-full w-full object-cover"
                              loading="lazy"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center font-semibold text-accent">
                              {testimonial.name.charAt(0)}
                            </div>
                          )}
                        </div>

                        <div className="min-w-0">
                          <h3 className="truncate font-semibold text-foreground">
                            {testimonial.name}
                          </h3>

                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {testimonial.role}
                          </p>

                          <p className="truncate text-xs text-muted-foreground">
                            {testimonial.organisation}
                          </p>
                        </div>
                      </div>

                      {/* Video and Profile Links */}
                      <div className="flex shrink-0 items-center gap-2">
                        {testimonial.video && (
                          <a
                            href={testimonial.video}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Watch ${testimonial.name}'s video`}
                            title="Watch Video"
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:border-accent hover:bg-accent/10 hover:text-accent"
                          >
                            <Play className="h-4 w-4" />
                          </a>
                        )}

                        {testimonial.link && (
                          <a
                            href={testimonial.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit ${testimonial.name}'s profile`}
                            title="LinkedIn Profile"
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:border-accent hover:bg-accent/10 hover:text-accent"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselPrevious
              aria-label="Previous testimonials"
              className="left-0 border-border bg-background text-foreground hover:bg-muted"
            />

            <CarouselNext
              aria-label="Next testimonials"
              className="right-0 border-border bg-background text-foreground hover:bg-muted"
            />
          </Carousel>
        </div>

        {/* Closing Statement */}
        <p className="mt-12 text-center text-sm text-muted-foreground">
          Every voice represents an experience worth sharing.
        </p>
      </div>
    </section>
  );
};

export default Testimonials;
