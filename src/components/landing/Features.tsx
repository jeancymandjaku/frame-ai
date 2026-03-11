import { Wand2, Sparkles, Zap, Film, Palette, Clock } from 'lucide-react';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';

const features = [
  {
    icon: Wand2,
    title: 'Montage auto IA',
    description: 'Déposez vos rushes et laissez l\'IA créer un montage soigné en quelques secondes. Détection de scènes et rythme intégrés.',
  },
  {
    icon: Sparkles,
    title: 'Effets magiques',
    description: 'Effets cinématiques, transitions et motion graphics en un clic, propulsés par l\'IA générative.',
  },
  {
    icon: Zap,
    title: 'Export instantané',
    description: 'Rendez vos vidéos 4K jusqu\'à 10x plus vite grâce à l\'encodage accéléré dans le cloud.',
  },
  {
    icon: Film,
    title: 'Sous-titres intelligents',
    description: 'Générez automatiquement des sous-titres précis dans plus de 50 langues avec un timing parfait.',
  },
  {
    icon: Palette,
    title: 'Étalonnage IA',
    description: 'Reproduisez n\'importe quel look cinéma. Importez une image de référence et l\'IA réplique la palette exacte.',
  },
  {
    icon: Clock,
    title: 'Historique des versions',
    description: 'Chaque modification est sauvegardée. Remontez dans le temps et reprenez à partir de n\'importe quelle version.',
  },
];

const Features = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="features" className="section-padding relative">
      <div ref={ref} className="container mx-auto">
        <div className={`text-center mb-10 md:mb-16 reveal ${isVisible ? 'visible' : ''}`}>
          <span className="text-primary font-medium text-xs md:text-sm uppercase tracking-widest">Fonctionnalités</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-3 md:mb-4">
            Tout ce qu'il vous faut,{' '}
            <span className="gradient-text">rien de superflu</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base text-balance px-2">
            Des outils de montage vidéo professionnels, simplifiés par l'IA. Pas de courbe d'apprentissage, pas de menus surchargés.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`group p-5 md:p-6 rounded-xl bg-card border border-border hover:glow-border transition-all duration-300 reveal ${isVisible ? 'visible' : ''} reveal-delay-${i < 5 ? i + 1 : 5}`}
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3 md:mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
              </div>
              <h3 className="font-display text-base md:text-lg font-semibold mb-2 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
