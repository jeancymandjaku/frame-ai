import { Check } from 'lucide-react';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';

const plans = [
  {
    name: 'Gratuit',
    price: '0 €',
    period: 'pour toujours',
    description: 'Parfait pour commencer',
    features: ['5 projets', 'Export 720p', 'Montage auto IA', 'Effets de base', 'Support communautaire'],
    cta: 'Commencer',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '19 €',
    period: '/mois',
    description: 'Pour les créateurs ambitieux',
    features: ['Projets illimités', 'Export 4K', 'Toutes les fonctions IA', 'Bibliothèque d\'effets premium', 'Support prioritaire', 'Branding personnalisé'],
    cta: 'Essai gratuit',
    highlighted: true,
  },
  {
    name: 'Équipe',
    price: '49 €',
    period: '/mois',
    description: 'Collaborez à grande échelle',
    features: ['Tout du plan Pro', 'Espace de travail équipe', 'Collaboration en temps réel', 'Tableau de bord admin', 'SSO & accès API', 'Gestionnaire de compte dédié'],
    cta: 'Contacter les ventes',
    highlighted: false,
  },
];

const Pricing = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="pricing" className="section-padding relative">
      <div ref={ref} className="container mx-auto">
        <div className={`text-center mb-10 md:mb-16 reveal ${isVisible ? 'visible' : ''}`}>
          <span className="text-primary font-medium text-xs md:text-sm uppercase tracking-widest">Tarifs</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-3 md:mb-4">
            Des prix <span className="gradient-text">simples et transparents</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base">
            Aucun frais caché. Commencez gratuitement et passez à la vitesse supérieure quand vous êtes prêt.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`relative p-6 md:p-8 rounded-xl border transition-all duration-300 reveal ${isVisible ? 'visible' : ''} reveal-delay-${i + 1} ${
                plan.highlighted
                  ? 'glow-border bg-card sm:scale-[1.02]'
                  : 'border-border bg-card hover:border-primary/20'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold whitespace-nowrap">
                  Le plus populaire
                </div>
              )}
              <h3 className="font-display text-lg md:text-xl font-semibold text-foreground">{plan.name}</h3>
              <p className="text-muted-foreground text-xs md:text-sm mt-1">{plan.description}</p>
              <div className="mt-4 md:mt-6 mb-4 md:mb-6">
                <span className="font-display text-3xl md:text-4xl font-bold text-foreground">{plan.price}</span>
                <span className="text-muted-foreground text-xs md:text-sm">{plan.period}</span>
              </div>
              <ul className="space-y-2.5 md:space-y-3 mb-6 md:mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-xs md:text-sm text-secondary-foreground">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-2.5 md:py-3 rounded-lg font-medium text-sm transition-all ${
                  plan.highlighted
                    ? 'bg-primary text-primary-foreground hover:opacity-90'
                    : 'border border-border text-foreground hover:border-primary/50'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
