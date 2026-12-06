import { ArrowUpRight, ExternalLink, Linkedin, Quote, Star } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { impactTestimonials } from "@/components/Impact";

type Testimonial = (typeof impactTestimonials)[number];

const getExistingUrl = (testimonial: Testimonial): string | undefined => {
  if ("url" in testimonial && typeof testimonial.url === "string") {
    return testimonial.url;
  }

  return undefined;
};

const getYouTubeEmbedUrl = (url: string): string | undefined => {
  try {
    const parsedUrl = new URL(url);
    const host = parsedUrl.hostname.replace(/^www\./, "");
    let videoId: string | undefined;

    if (host === "youtu.be") {
      videoId = parsedUrl.pathname.split("/").filter(Boolean)[0];
    } else if (host === "youtube.com" || host === "m.youtube.com") {
      if (parsedUrl.pathname === "/watch") {
        videoId = parsedUrl.searchParams.get("v") ?? undefined;
      } else {
        const segments = parsedUrl.pathname.split("/").filter(Boolean);
        videoId = segments[segments.length - 1];
      }
    }

    return videoId ? `https://www.youtube-nocookie.com/embed/${videoId}` : undefined;
  } catch {
    return undefined;
  }
};

const isLinkedInUrl = (url: string): boolean => {
  try {
    return new URL(url).hostname.toLowerCase().endsWith("linkedin.com");
  } catch {
    return false;
  }
};

const Testimonials = () => (
  <section id="solutions" className="bg-background py-20 md:py-24">
    <div className="container mx-auto px-4">
      <div className="mb-12 text-center md:mb-14">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          Voices &amp; Experiences
        </p>
        <h2 className="text-3xl font-bold text-foreground md:text-4xl">
          Testimonials
        </h2>
      </div>

      <Carousel
        opts={{ align: "start", loop: impactTestimonials.length > 1 }}
        className="mx-auto max-w-7xl px-10 md:px-12"
        aria-label="Almavue testimonials"
      >
        <CarouselContent className="items-stretch">
          {impactTestimonials.map((testimonial) => {
            const url = getExistingUrl(testimonial);
            const youtubeEmbedUrl = url ? getYouTubeEmbedUrl(url) : undefined;
            const linkedIn = url ? isLinkedInUrl(url) : false;

            return (
              <CarouselItem
                key={`${testimonial.name}-${testimonial.organisation}`}
                className="basis-full sm:basis-1/2 xl:basis-1/3"
              >
                <article className="flex h-full min-h-[360px] flex-col overflow-hidden rounded-md border border-border/70 bg-card p-6 shadow-sm transition-colors duration-300 hover:border-accent/40 md:p-7">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-md bg-accent/10 text-accent">
                      <Quote className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${testimonial.rating} out of 5 stars`}
                    >
                      {Array.from({ length: testimonial.rating }).map((_, index) => (
                        <Star
                          key={index}
                          className="h-4 w-4 fill-accent text-accent"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>

                  {youtubeEmbedUrl && (
                    <div className="mb-5 aspect-video overflow-hidden rounded-md bg-muted">
                      <iframe
                        src={youtubeEmbedUrl}
                        title={`${testimonial.name} testimonial video`}
                        className="h-full w-full"
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    </div>
                  )}

                  <p className="flex-1 text-sm leading-7 text-foreground/80 md:text-base">
                    {testimonial.review}
                  </p>

                  <div className="mt-6 flex items-end justify-between gap-4 border-t border-border/70 pt-5">
                    <div className="min-w-0">
                      <h3 className="truncate font-semibold text-foreground">
                        {testimonial.name}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {testimonial.role}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {testimonial.organisation}
                      </p>
                    </div>

                    {url && !youtubeEmbedUrl && (
                      <a
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        aria-label={`Open ${testimonial.name}'s ${linkedIn ? "LinkedIn" : "original"} content in a new tab`}
                      >
                        {linkedIn ? (
                          <Linkedin className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span className="hidden sm:inline">
                          {linkedIn ? "LinkedIn" : "View original"}
                        </span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        {impactTestimonials.length > 1 && (
          <>
            <CarouselPrevious
              aria-label="Previous testimonials"
              className="left-0 border-border bg-background text-foreground hover:bg-muted"
            />
            <CarouselNext
              aria-label="Next testimonials"
              className="right-0 border-border bg-background text-foreground hover:bg-muted"
            />
          </>
        )}
      </Carousel>
    </div>
  </section>
);

export default Testimonials;
