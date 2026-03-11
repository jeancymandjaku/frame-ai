import { useScrollReveal } from '@/hooks/use-scroll-reveal';

const brands = [
  {
    name: 'Adobe',
    svg: (
      <svg viewBox="0 0 30 26" fill="currentColor" className="h-6 md:h-7 w-auto">
        <path d="M11.13 0H0v26l11.13-26zM18.87 0H30v26L18.87 0zM15 9.6L20.17 26h-3.98l-1.56-4.86h-4.9L15 9.6z" />
      </svg>
    ),
  },
  {
    name: 'Netflix',
    svg: (
      <svg viewBox="0 0 111 30" fill="currentColor" className="h-5 md:h-6 w-auto">
        <path d="M105.06 1.53c-1.75-.25-3.56-.42-5.42-.42-6.85 0-10.16 3.67-10.16 9.36v3.32h-4.09v6.39h4.09v15.62h7.35V20.18h5.55l.84-6.39h-6.39v-2.7c0-2.44.72-3.61 3.56-3.61h2.85V1.53h-.18zM20.6 0L9.22 27.78h7.46L20.6 19.8l3.92 7.98h7.46L20.6 0zM62.67 7.3c-7.24 0-12.14 5.42-12.14 12.14s4.9 12.14 12.14 12.14 12.14-5.42 12.14-12.14S69.91 7.3 62.67 7.3zm0 18.2c-3.18 0-4.9-2.65-4.9-6.07s1.72-6.07 4.9-6.07 4.9 2.65 4.9 6.07-1.72 6.07-4.9 6.07zM41.68 7.3c-3.66 0-6.18 1.72-7.46 4.09V7.79h-7.35v19.99h7.35v-10.5c0-3.18 1.51-5.08 4.27-5.08 2.56 0 3.87 1.72 3.87 4.78v10.8h7.35V15.37c0-5.31-3.18-8.07-8.03-8.07zM81.16 7.3c-3.66 0-6.18 1.72-7.46 4.09V7.79h-7.35v19.99h7.35v-10.5c0-3.18 1.51-5.08 4.27-5.08 2.56 0 3.87 1.72 3.87 4.78v10.8h7.35V15.37c0-5.31-3.18-8.07-8.03-8.07z" />
      </svg>
    ),
  },
  {
    name: 'Spotify',
    svg: (
      <svg viewBox="0 0 168 168" fill="currentColor" className="h-6 md:h-7 w-auto">
        <path d="M84 0C37.6 0 0 37.6 0 84s37.6 84 84 84 84-37.6 84-84S130.4 0 84 0zm38.5 121.3c-1.5 2.5-4.7 3.2-7.1 1.7-19.5-11.9-44.1-14.6-73-8-2.8.6-5.6-1.1-6.2-3.9-.6-2.8 1.1-5.6 3.9-6.2 31.7-7.2 58.9-4.1 80.9 9.3 2.5 1.5 3.2 4.7 1.5 7.1zm10.3-22.9c-1.9 3.1-5.9 4-9 2.1-22.3-13.7-56.3-17.7-82.7-9.7-3.4 1-7-1-8-4.4-1-3.4 1-7 4.4-8 30.2-9.1 67.7-4.7 93.2 11 3.1 1.9 4 5.9 2.1 9zm.9-23.8c-26.7-15.9-70.9-17.3-96.4-9.6-4.1 1.2-8.4-1.1-9.6-5.2-1.2-4.1 1.1-8.4 5.2-9.6 29.3-8.9 78-7.2 108.8 11.1 3.7 2.2 4.9 7 2.7 10.6-2.2 3.7-7 4.9-10.7 2.7z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    svg: (
      <svg viewBox="0 0 159 110" fill="currentColor" className="h-5 md:h-6 w-auto">
        <path d="M154 17.5c-1.8-6.7-7.1-12-13.8-13.8C128 0 79.5 0 79.5 0S31 0 18.8 3.7C12.1 5.5 6.8 10.8 5 17.5 1.3 29.7 1.3 55 1.3 55s0 25.3 3.7 37.5c1.8 6.7 7.1 12 13.8 13.8C31 110 79.5 110 79.5 110s48.5 0 60.7-3.7c6.7-1.8 12-7.1 13.8-13.8 3.7-12.2 3.7-37.5 3.7-37.5s0-25.3-3.7-37.5zM64 79V31l40.4 24L64 79z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    svg: (
      <svg viewBox="0 0 48 48" fill="currentColor" className="h-6 md:h-7 w-auto">
        <path d="M38.4 21.7V16c-2.7 0-5.2-.8-7.3-2.3-2.3-1.7-3.9-4.2-4.5-7h-5.4v25.6c0 3-2.4 5.4-5.4 5.4s-5.4-2.4-5.4-5.4 2.4-5.4 5.4-5.4c.6 0 1.1.1 1.6.3v-5.5c-.5-.1-1.1-.1-1.6-.1-6 0-10.8 4.9-10.8 10.8S9.8 43.2 15.8 43.2c6 0 10.8-4.9 10.8-10.8V21.9c2.8 2 6.2 3.2 9.8 3.2v-3.4h2z" />
      </svg>
    ),
  },
  {
    name: 'Twitch',
    svg: (
      <svg viewBox="0 0 256 268" fill="currentColor" className="h-6 md:h-7 w-auto">
        <path d="M17.46 0L0 46.56v185.2h63.14V268h46.56l36.11-36.11h54.67L256 176.49V0H17.46zm22.6 22.6h193.31v140.7l-40.97 40.97h-68.26L87.72 240.7V204.3H40.06V22.6zm68.26 113.5h22.6V68.26h-22.6v67.84zm63.14 0h22.6V68.26h-22.6v67.84z" />
      </svg>
    ),
  },
  {
    name: 'Figma',
    svg: (
      <svg viewBox="0 0 38 57" fill="currentColor" className="h-6 md:h-7 w-auto">
        <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
        <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
        <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
        <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
        <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
      </svg>
    ),
  },
  {
    name: 'Slack',
    svg: (
      <svg viewBox="0 0 54 54" fill="currentColor" className="h-6 md:h-7 w-auto">
        <path d="M19.7 0a4.7 4.7 0 0 0 0 9.4h4.7V4.7A4.7 4.7 0 0 0 19.7 0zm0 12.6H4.7a4.7 4.7 0 1 0 0 9.4h15a4.7 4.7 0 0 0 0-9.4zM54 17.3a4.7 4.7 0 0 0-9.4 0v4.7h4.7A4.7 4.7 0 0 0 54 17.3zm-12.6 0V4.7a4.7 4.7 0 0 0-9.4 0v12.6a4.7 4.7 0 0 0 9.4 0zM36.7 54a4.7 4.7 0 0 0 0-9.4H32v4.7A4.7 4.7 0 0 0 36.7 54zm0-12.6h15a4.7 4.7 0 0 0 0-9.4h-15a4.7 4.7 0 0 0 0 9.4zM0 36.7a4.7 4.7 0 0 0 9.4 0V32H4.7A4.7 4.7 0 0 0 0 36.7zm12.6 0v12.6a4.7 4.7 0 0 0 9.4 0V36.7a4.7 4.7 0 0 0-9.4 0z" />
      </svg>
    ),
  },
];

const LogoCarousel = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-10 md:py-16 px-4 md:px-8 relative overflow-hidden">
      <div ref={ref} className={`container mx-auto reveal ${isVisible ? 'visible' : ''}`}>
        <p className="text-center text-xs md:text-sm text-muted-foreground mb-6 md:mb-8 uppercase tracking-widest">
          Utilisé par les équipes créatives de
        </p>
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-l from-background to-transparent z-10" />

          <div className="flex animate-logo-scroll items-center">
            {[...brands, ...brands].map((brand, i) => (
              <div
                key={`${brand.name}-${i}`}
                className="flex-shrink-0 mx-8 md:mx-12 flex items-center justify-center text-muted-foreground/30 hover:text-muted-foreground/60 transition-colors"
              >
                {brand.svg}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoCarousel;
