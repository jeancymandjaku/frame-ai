import { ArrowRight, Play } from 'lucide-react';
import { Link as ScrollLink } from 'react-scroll';
import CountUp from 'react-countup';
import heroImage from '@/assets/hero-editor.jpg';

const stats = [
  { value: 10, suffix: 'M+', label: 'Vidéos créées' },
  { value: 500, suffix: 'K+', label: 'Utilisateurs actifs' },
  { value: 4.9, decimals: 1, suffix: '/5', label: 'Note utilisateurs' },
];

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center hero-gradient overflow-hidden pt-20 pb-12 md:pt-16">
      <div className="dot-pattern absolute inset-0 opacity-30" />
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-8 md:mb-12">
          <div className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 rounded-full glow-border mb-6 md:mb-8 opacity-0 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
            <span className="text-xs md:text-sm text-muted-foreground">Propulsé par une IA nouvelle génération</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-4 md:mb-6 opacity-0 animate-fade-in [animation-delay:0.15s]">
            Montez vos vidéos avec{' '}
            <span className="gradient-text">des super-pouvoirs IA</span>
          </h1>

          <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 md:mb-10 opacity-0 animate-fade-in [animation-delay:0.3s] text-balance px-2">
            Créez des vidéos époustouflantes en minutes, pas en heures. FrameAI comprend votre vision et fait le gros du travail — coupes, effets, étalonnage, tout est automatique.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 mb-10 md:mb-16 opacity-0 animate-fade-in [animation-delay:0.45s]">
            <ScrollLink
              to="download"
              smooth
              duration={600}
              offset={-70}
              className="group w-full sm:w-auto px-7 md:px-8 py-3 md:py-3.5 rounded-lg bg-primary text-primary-foreground font-semibold text-base flex items-center justify-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
            >
              Commencer gratuitement
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </ScrollLink>
            <ScrollLink
              to="demo"
              smooth
              duration={600}
              offset={-70}
              className="w-full sm:w-auto px-7 md:px-8 py-3 md:py-3.5 rounded-lg border border-border text-foreground font-medium text-base flex items-center justify-center gap-2 hover:border-primary/50 transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4 text-primary" />
              Voir la démo
            </ScrollLink>
          </div>
        </div>

        {/* Hero image */}
        <div className="relative max-w-5xl mx-auto opacity-0 animate-fade-in-up [animation-delay:0.6s]">
          <div className="glow-box rounded-lg md:rounded-xl overflow-hidden border border-border">
            <img
              src={heroImage}
              alt="Interface de l'éditeur FrameAI"
              className="w-full h-auto"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto mt-10 md:mt-16 opacity-0 animate-fade-in [animation-delay:0.8s]">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
                <CountUp
                  end={stat.value}
                  decimals={stat.decimals || 0}
                  duration={2.5}
                  enableScrollSpy
                  scrollSpyOnce
                />
                {stat.suffix}
              </div>
              <div className="text-xs md:text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
