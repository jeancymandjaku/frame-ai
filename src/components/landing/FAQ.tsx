import { useState } from 'react';
import { SlideDown } from 'react-slidedown';
import 'react-slidedown/lib/slidedown.css';
import { ChevronDown } from 'lucide-react';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';

const faqs = [
  {
    q: 'FrameAI est-il vraiment gratuit pour commencer ?',
    a: 'Oui ! Le plan Gratuit inclut 5 projets, l\'export 720p et l\'accès au montage auto IA. Aucune carte bancaire requise.',
  },
  {
    q: 'Quels formats vidéo sont supportés ?',
    a: 'Nous supportons tous les formats principaux : MP4, MOV, AVI, MKV, WebM et ProRes. Importez et exportez dans le format de votre choix.',
  },
  {
    q: 'Comment fonctionne le montage auto IA ?',
    a: 'Notre IA analyse vos rushes pour les scènes, le rythme et les repères audio, puis crée un montage optimisé. Vous pouvez affiner chaque coupe ensuite.',
  },
  {
    q: 'Puis-je collaborer avec mon équipe en temps réel ?',
    a: 'Absolument. Le plan Équipe inclut la collaboration en temps réel — plusieurs monteurs peuvent travailler sur le même projet simultanément avec une synchronisation en direct.',
  },
  {
    q: 'Mon contenu est-il sécurisé et privé ?',
    a: 'Tous les envois sont chiffrés de bout en bout. Nous n\'utilisons jamais votre contenu pour l\'entraînement. Vos rushes restent les vôtres, toujours.',
  },
  {
    q: 'Puis-je annuler à tout moment ?',
    a: 'Oui, tous les plans sont sans engagement. Annulez à tout moment depuis votre tableau de bord, sans aucune complication.',
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="faq" className="section-padding relative">
      <div ref={ref} className="container mx-auto max-w-3xl">
        <div className={`text-center mb-10 md:mb-16 reveal ${isVisible ? 'visible' : ''}`}>
          <span className="text-primary font-medium text-xs md:text-sm uppercase tracking-widest">FAQ</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-3 md:mb-4">
            Des <span className="gradient-text">questions ?</span>
          </h2>
          <p className="text-muted-foreground text-sm md:text-base">On a les réponses.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`rounded-xl border border-border bg-card overflow-hidden transition-all hover:border-primary/20 reveal ${isVisible ? 'visible' : ''} reveal-delay-${Math.min(i + 1, 5)}`}
            >
              <button
                className="w-full flex items-center justify-between p-4 md:p-5 text-left"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-medium text-foreground text-xs md:text-sm pr-4">{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 md:w-5 md:h-5 text-muted-foreground flex-shrink-0 transition-transform duration-200 ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <SlideDown>
                {openIndex === i ? (
                  <div className="px-4 md:px-5 pb-4 md:pb-5 text-xs md:text-sm text-muted-foreground leading-relaxed">
                    {faq.a}
                  </div>
                ) : null}
              </SlideDown>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
