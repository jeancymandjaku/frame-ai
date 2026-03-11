import { Star } from 'lucide-react';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Créatrice YouTube, 2M abonnés',
    quote: "FrameAI a réduit mon temps de montage de 8 heures à 45 minutes. Le montage auto IA est incroyable — il comprend le rythme mieux que la plupart des monteurs avec qui j'ai travaillé.",
    rating: 5,
  },
  {
    name: 'Marcus Rivera',
    role: 'Réalisateur freelance',
    quote: "L'étalonnage IA est révolutionnaire. J'importe une image de référence et il reproduit le look à chaque fois. Mes clients pensent que j'y ai passé des heures.",
    rating: 5,
  },
  {
    name: 'Aisha Patel',
    role: 'Directrice Marketing, TechCorp',
    quote: "On produit maintenant plus de 30 vidéos sociales par semaine. Avant FrameAI, on en faisait à peine 10. Les fonctions de collaboration sont incroyablement fluides.",
    rating: 5,
  },
  {
    name: 'Jake Thomsen',
    role: 'Créateur TikTok',
    quote: "Les sous-titres intelligents valent l'abonnement à eux seuls. Timing parfait, styles magnifiques, et il comprend même l'argot. Indispensable.",
    rating: 5,
  },
];

const Testimonials = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="testimonials" className="section-padding relative">
      <div ref={ref} className="container mx-auto">
        <div className={`text-center mb-10 md:mb-16 reveal ${isVisible ? 'visible' : ''}`}>
          <span className="text-primary font-medium text-xs md:text-sm uppercase tracking-widest">Témoignages</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-3 md:mb-4">
            Adopté par les <span className="gradient-text">créateurs</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base">
            Rejoignez des milliers de créateurs qui sont passés au montage intelligent.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 md:gap-6 max-w-4xl mx-auto">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`p-5 md:p-6 rounded-xl bg-card border border-border hover:glow-border transition-all duration-300 reveal ${isVisible ? 'visible' : ''} reveal-delay-${i + 1}`}
            >
              <div className="flex gap-1 mb-3 md:mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 md:w-4 md:h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-secondary-foreground text-xs md:text-sm leading-relaxed mb-4 md:mb-6">&ldquo;{t.quote}&rdquo;</p>
              <div>
                <div className="font-semibold text-foreground text-sm">{t.name}</div>
                <div className="text-muted-foreground text-xs">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
