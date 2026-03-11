import { Zap } from 'lucide-react';
import { Link as ScrollLink } from 'react-scroll';

const footerLinks = [
  { label: 'Fonctionnalités', to: 'features' },
  { label: 'Tarifs', to: 'pricing' },
  { label: 'Témoignages', to: 'testimonials' },
  { label: 'FAQ', to: 'faq' },
  { label: 'Télécharger', to: 'download' },
];

const Footer = () => {
  return (
    <footer className="border-t border-border py-12 px-4 md:px-8">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-primary" />
            <span className="font-display font-bold text-foreground">FrameAI</span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-6">
            {footerLinks.map((item) => (
              <ScrollLink
                key={item.to}
                to={item.to}
                smooth
                duration={600}
                offset={-70}
                className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer"
              >
                {item.label}
              </ScrollLink>
            ))}
          </nav>

          <p className="text-xs text-muted-foreground">
            © 2026 FrameAI. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
