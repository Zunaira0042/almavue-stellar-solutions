
import { useMemo } from "react";
import { Quote, Star, Globe2, ArrowUpRight } from "lucide-react";

// Automatically loads every image inside src/assets/impact.
// Add new event photos to this folder and they will appear here.
const imageModules = import.meta.glob(
  "@/assets/impact/*.{png,jpg,jpeg,webp}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

const impactPhotos = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, image]) => image as string);

export const impactTestimonials = [
  {
    name: "Trecy Ingutia",
    role: "Project Manager",
    organisation: "Kabila La Vijana",
    rating: 5,
    review:
      "Almavue created a meaningful space where young people felt heard, supported, and inspired. The conversations brought hope, strengthened resilience, and encouraged us to continue building safe spaces where youth can openly discuss mental health.",
  },
  {
    name: "Japheth Ambui",
    role: "Youth Leader",
    organisation: "Kabila La Vijana",
    rating: 5,
    review:
      "This discussion encouraged honest conversations around mental health while empowering young people with confidence, resilience, and the courage to seek support whenever they need it.",
  },
  {
    name: "Oluwabukola",
    role: "Participant",
    organisation: "Purpose Driven Life",
    rating: 5,
    review:
      "This session helped me reflect deeply and untangle the way I approach challenges. It gave me a new perspective for understanding my life and responding to problems with greater purpose, confidence, and clarity.",
  },
  {
    name: "Sharoon Rayes",
    role: "Participant",
    organisation: "Purpose Driven Life",
    rating: 5,
    review:
      "I loved the open discussion about living a purposeful life. Whether in marriage, parenthood, education, career, or any other path, the greatest lesson was that true purpose begins with knowing yourself first.",
  },
];

const countries = [
  { name: "Pakistan", x: 68, y: 51 },
  { name: "Uzbekistan", x: 64, y: 42 },
  { name: "Kenya", x: 57, y: 69 },
  { name: "Nigeria", x: 45, y: 60 },
  { name: "USA", x: 24, y: 39 },
  { name: "Canada", x: 26, y: 27 },
];

const Impact = () => {
  const photoRows = useMemo(() => {
    if (impactPhotos.length === 0) return { first: [], second: [] };

    return {
      first: [...impactPhotos, ...impactPhotos],
      second: [...impactPhotos].reverse().concat([...impactPhotos].reverse()),
    };
  }, []);

  return (
    <section
      id="impact"
      className="relative overflow-hidden bg-muted/30 py-24 md:py-32"
    >
      <style>{`
        @keyframes impactGlobeSpin {
          0% { transform: rotateY(0deg); }
          100% { transform: rotateY(360deg); }
        }

        @keyframes impactFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-9px); }
        }

        @keyframes impactMoveLeft {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        @keyframes impactMoveRight {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }

        @keyframes impactPulse {
          0%, 100% { opacity: .55; transform: scale(.85); }
          50% { opacity: 1; transform: scale(1.2); }
        }

        .impact-globe-rotation {
          transform-origin: center;
          animation: impactGlobeSpin 32s linear infinite;
          transform-style: preserve-3d;
        }

        .impact-photo-track-left {
          animation: impactMoveLeft 55s linear infinite;
        }

        .impact-photo-track-right {
          animation: impactMoveRight 60s linear infinite;
        }

        .impact-photo-track-left:hover,
        .impact-photo-track-right:hover {
          animation-play-state: paused;
        }

        .impact-float {
          animation: impactFloat 6s ease-in-out infinite;
        }

        .impact-pin {
          animation: impactPulse 2.5s ease-in-out infinite;
          transform-origin: center;
        }

        .impact-globe-scene {
          perspective: 1000px;
        }

        .impact-globe-sphere {
          position: relative;
          overflow: hidden;
          border-radius: 50%;
          background:
            radial-gradient(circle at 34% 30%, rgba(31, 115, 155, .45), transparent 35%),
            radial-gradient(circle at 70% 75%, rgba(10, 65, 105, .8), transparent 55%),
            linear-gradient(145deg, #071b32, #020b19 75%);
          box-shadow:
            inset -30px -15px 65px rgba(0, 0, 0, .85),
            inset 15px 10px 40px rgba(65, 177, 210, .15),
            0 0 65px rgba(20, 160, 190, .12);
        }

        .impact-globe-sphere::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;
          border-radius: 50%;
          background: linear-gradient(
            105deg,
            transparent 25%,
            rgba(0, 0, 0, .05) 50%,
            rgba(0, 0, 0, .55) 100%
          );
        }

        .impact-globe-sphere::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 3;
          pointer-events: none;
          border-radius: 50%;
          border: 1px solid rgba(111, 211, 229, .25);
          box-shadow: inset 0 0 35px rgba(60, 190, 220, .12);
        }

        .impact-globe-map {
          animation: impactGlobeSpin 32s linear infinite;
          transform-origin: center;
          transform-box: fill-box;
        }

        @media (prefers-reduced-motion: reduce) {
          .impact-globe-rotation,
          .impact-globe-map,
          .impact-photo-track-left,
          .impact-photo-track-right,
          .impact-float,
          .impact-pin {
            animation: none !important;
          }
        }
      `}</style>

      <div className="container mx-auto px-4">
        {/* HEADER */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-cyan-500">
            Beyond Borders
          </p>

          <h2 className="mb-6 text-4xl font-bold md:text-5xl">
            Our{" "}
            <span className="bg-gradient-accent bg-clip-text text-transparent">
              Global Impact
            </span>
          </h2>

          <p className="text-lg leading-8 text-foreground/70 md:text-xl">
            Connecting people, ideas, and opportunities through meaningful
            initiatives across communities and countries.
          </p>
        </div>

        {/* GLOBE */}
        <div className="relative mx-auto mb-20 max-w-5xl">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[100px]" />

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1fr_1.2fr_1fr]">
            {/* LEFT COUNTRY LIST */}
            <div className="order-2 space-y-5 lg:order-1">
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                Our Reach
              </p>

              {countries.slice(0, 3).map((country) => (
                <div
                  key={country.name}
                  className="flex items-center gap-3"
                >
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-50" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
                  </span>
                  <span className="text-sm font-medium text-foreground/80">
                    {country.name}
                  </span>
                </div>
              ))}
            </div>

            {/* CENTRE GLOBE */}
            <div className="order-1 mx-auto w-full max-w-[390px] lg:order-2">
              <div className="impact-float impact-globe-scene mx-auto aspect-square w-full max-w-[370px]">
                <div className="impact-globe-sphere aspect-square w-full">
                  <svg
                    viewBox="0 0 400 400"
                    className="absolute inset-0 h-full w-full"
                    role="img"
                    aria-label="Stylised rotating globe representing Almavue's international reach"
                  >
                    <defs>
                      <clipPath id="impact-globe-clip">
                        <circle cx="200" cy="200" r="198" />
                      </clipPath>

                      <radialGradient id="impact-land">
                        <stop offset="0%" stopColor="#63d5d7" stopOpacity=".75" />
                        <stop offset="100%" stopColor="#24899e" stopOpacity=".55" />
                      </radialGradient>

                      <filter id="impact-glow">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    <g clipPath="url(#impact-globe-clip)">
                      {/* Latitude and longitude lines */}
                      <g
                        fill="none"
                        stroke="#77d6e5"
                        strokeOpacity=".18"
                        strokeWidth="1"
                      >
                        <ellipse cx="200" cy="200" rx="190" ry="65" />
                        <ellipse cx="200" cy="200" rx="190" ry="125" />
                        <ellipse cx="200" cy="200" rx="65" ry="190" />
                        <ellipse cx="200" cy="200" rx="125" ry="190" />
                        <path d="M10 200 H390" />
                        <path d="M200 10 V390" />
                      </g>

                      {/* Simplified continent silhouettes */}
                      <g
                        className="impact-globe-map"
                        fill="url(#impact-land)"
                        stroke="#8ce5e8"
                        strokeOpacity=".3"
                        strokeWidth="1"
                      >
                        {/* North America */}
                        <path d="M42 94 L61 69 94 53 125 62 147 84 142 103 122 112 114 132 96 143 88 169 69 159 60 133 42 119 Z" />
                        <path d="M115 151 L137 153 150 174 144 195 157 218 148 246 133 235 125 208 111 186 Z" />

                        {/* South America */}
                        <path d="M151 230 L174 238 188 260 183 285 171 309 165 339 151 363 139 337 143 309 130 283 137 254 Z" />

                        {/* Europe */}
                        <path d="M180 90 L201 78 222 83 233 98 222 112 205 114 194 128 178 115 Z" />

                        {/* Africa */}
                        <path d="M194 139 L224 131 249 148 253 175 239 199 230 230 211 258 195 234 187 207 175 181 179 153 Z" />

                        {/* Asia */}
                        <path d="M229 83 L261 63 301 67 337 87 365 113 349 134 323 130 308 150 284 145 266 163 246 146 226 126 Z" />
                        <path d="M260 155 L283 160 298 180 291 203 270 208 256 188 Z" />

                        {/* Japan / island details */}
                        <path d="M337 167 L345 176 340 189 332 183 Z" />
                        <path d="M288 226 L300 231 296 245 286 240 Z" />
                        <path d="M235 270 L243 277 238 287 231 280 Z" />
                      </g>

                      {/* Connection arcs */}
                      <g
                        fill="none"
                        stroke="#6de4ed"
                        strokeWidth="1.2"
                        strokeDasharray="4 6"
                        opacity=".7"
                      >
                        <path d="M105 150 Q195 20 285 155" />
                        <path d="M105 150 Q190 290 225 245" />
                        <path d="M225 245 Q275 150 285 155" />
                      </g>

                      {/* Country activity points */}
                      <g filter="url(#impact-glow)">
                        {countries.map((country) => {
                          const x = country.x * 4;
                          const y = country.y * 4;

                          return (
                            <g key={country.name}>
                              <circle
                                className="impact-pin"
                                cx={x}
                                cy={y}
                                r="7"
                                fill="#65e8e9"
                                opacity=".25"
                              />
                              <circle
                                cx={x}
                                cy={y}
                                r="3.5"
                                fill="#b6ffff"
                              />
                            </g>
                          );
                        })}
                      </g>
                    </g>
                  </svg>
                </div>
              </div>

              <div className="mt-8 text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/5 px-4 py-2 text-xs font-medium text-cyan-600 dark:text-cyan-300">
                  <Globe2 className="h-4 w-4" />
                  International Engagement
                </div>
              </div>
            </div>

            {/* RIGHT COUNTRY LIST */}
            <div className="order-3 space-y-5">
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                Across Continents
              </p>

              {countries.slice(3).map((country) => (
                <div
                  key={country.name}
                  className="flex items-center gap-3"
                >
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-50" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
                  </span>
                  <span className="text-sm font-medium text-foreground/80">
                    {country.name}
                  </span>
                </div>
              ))}

              <div className="pt-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Emerging Horizon
                </p>
                <p className="mt-3 flex items-center gap-3 text-sm text-foreground/60">
                  <span className="h-2 w-2 rounded-full border border-cyan-500/70" />
                  Jordan
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* PHOTO GALLERY */}
        {impactPhotos.length > 0 && (
          <div className="relative mb-28 space-y-5">
            <div className="mb-10 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-500">
                Moments That Matter
              </p>
              <h3 className="mt-3 text-2xl font-bold md:text-3xl">
                Our Work in Motion
              </h3>
            </div>

            {/* First row */}
            <div className="overflow-hidden">
              <div className="impact-photo-track-left flex w-max items-center gap-5">
                {photoRows.first.map((photo, index) => (
                  <div
                    key={`first-${index}`}
                    className={`group relative w-[210px] shrink-0 overflow-hidden rounded-2xl border border-border/50 shadow-lg md:w-[280px] ${
                      index % 3 === 0
                        ? "h-[155px] md:h-[205px]"
                        : index % 3 === 1
                          ? "h-[185px] md:h-[245px]"
                          : "h-[165px] md:h-[220px]"
                    }`}
                  >
                    <img
                      src={photo}
                      alt={`Almavue activity ${((index % impactPhotos.length) + 1)}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent opacity-70" />
                  </div>
                ))}
              </div>
            </div>

            {/* Second row */}
            <div className="overflow-hidden">
              <div className="impact-photo-track-right flex w-max items-center gap-5">
                {photoRows.second.map((photo, index) => (
                  <div
                    key={`second-${index}`}
                    className={`group relative w-[210px] shrink-0 overflow-hidden rounded-2xl border border-border/50 shadow-lg md:w-[280px] ${
                      index % 3 === 0
                        ? "h-[185px] md:h-[235px]"
                        : index % 3 === 1
                          ? "h-[150px] md:h-[195px]"
                          : "h-[170px] md:h-[220px]"
                    }`}
                  >
                    <img
                      src={photo}
                      alt={`Almavue activity ${((index % impactPhotos.length) + 1)}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent opacity-70" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TESTIMONIALS */}
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-500">
              Voices & Experiences
            </p>

            <h3 className="mt-3 text-3xl font-bold md:text-4xl">
              What People Say
            </h3>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
              Reflections from people who have taken part in our initiatives
              and activities.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {impactTestimonials.map((testimonial) => (
              <article
                key={testimonial.name}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/60 bg-card p-7 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-xl md:p-9"
              >
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan-500/5 blur-3xl transition-all duration-500 group-hover:bg-cyan-500/10" />

                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-500">
                    <Quote className="h-5 w-5" />
                  </div>

                  <div className="flex items-center gap-1">
                    {Array.from({ length: testimonial.rating }).map(
                      (_, index) => (
                        <Star
                          key={index}
                          className="h-4 w-4 fill-amber-400 text-amber-400"
                        />
                      )
                    )}
                  </div>
                </div>

                <p className="relative z-10 my-7 flex-1 text-base leading-8 text-foreground/75 md:text-[17px]">
                  “{testimonial.review}”
                </p>

                <div className="relative z-10 flex items-center justify-between gap-4 border-t border-border/70 pt-5">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-cyan-500/20 bg-cyan-500/10 text-sm font-bold text-cyan-600 dark:text-cyan-300">
                      {testimonial.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>

                    <div className="min-w-0">
                      <h4 className="truncate font-bold">
                        {testimonial.name}
                      </h4>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {testimonial.role}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-cyan-600 dark:text-cyan-400">
                        {testimonial.organisation}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-500" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;