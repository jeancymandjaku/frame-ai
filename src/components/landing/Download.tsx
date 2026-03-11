import { Download as DownloadIcon, Apple, Monitor } from 'lucide-react';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';

const Download = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="download" className="section-padding relative">
      <div ref={ref} className="container mx-auto max-w-4xl">
        <div className={`relative rounded-xl md:rounded-2xl p-8 md:p-16 text-center glow-box overflow-hidden reveal ${isVisible ? 'visible' : ''}`}>
          <div className="hero-gradient absolute inset-0" />
          <div className="dot-pattern absolute inset-0 opacity-20" />
          <div className="relative z-10">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">
              Prêt à <span className="gradient-text">créer ?</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8 md:mb-10 text-sm md:text-base text-balance">
              Téléchargez FrameAI et commencez à monter avec des super-pouvoirs IA. Gratuit pour toujours, aucune carte bancaire requise.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
              <button className="w-full sm:w-auto flex items-center justify-center gap-3 px-6 md:px-8 py-3 md:py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-sm md:text-base hover:opacity-90 transition-opacity">
                <Apple className="w-5 h-5" />
                Télécharger pour Mac
              </button>
              <button className="w-full sm:w-auto flex items-center justify-center gap-3 px-6 md:px-8 py-3 md:py-4 rounded-xl border border-border text-foreground font-semibold text-sm md:text-base hover:border-primary/50 transition-colors">
                <Monitor className="w-5 h-5" />
                Télécharger pour Windows
              </button>
            </div>

            <p className="text-xs text-muted-foreground mt-5 md:mt-6 flex items-center justify-center gap-1">
              <DownloadIcon className="w-3 h-3" />
              Également disponible sur Linux. v3.2.1 — 180 Mo
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Download;
