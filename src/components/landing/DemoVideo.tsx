import { useScrollReveal } from '@/hooks/use-scroll-reveal';

const DemoVideo = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="demo" className="section-padding relative">
      <div ref={ref} className="container mx-auto max-w-4xl">
        <div className={`text-center mb-8 md:mb-12 reveal ${isVisible ? 'visible' : ''}`}>
          <span className="text-primary font-medium text-xs md:text-sm uppercase tracking-widest">Démo</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-3 md:mb-4">
            Voyez FrameAI <span className="gradient-text">en action</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base text-balance">
            Découvrez comment créer une vidéo professionnelle en quelques minutes.
          </p>
        </div>

        <div className={`relative rounded-xl md:rounded-2xl overflow-hidden glow-box border border-border reveal ${isVisible ? 'visible' : ''} reveal-delay-1`}>
          <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="FrameAI - Vidéo de démonstration"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoVideo;
