import { Link as ScrollLink } from 'react-scroll';
import { useState } from 'react';
import { Menu, X, Zap, Sun, Moon } from 'lucide-react';
import { useTheme } from 'next-themes';

const navItems = [
  { label: 'Fonctionnalités', to: 'features' },
  { label: 'Tarifs', to: 'pricing' },
  { label: 'Témoignages', to: 'testimonials' },
  { label: 'FAQ', to: 'faq' },
  { label: 'Télécharger', to: 'download' },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="container mx-auto flex items-center justify-between h-16 px-4 md:px-8">
        <div className="flex items-center gap-2 cursor-pointer">
          <Zap className="w-6 h-6 md:w-7 md:h-7 text-primary" />
          <span className="font-display font-bold text-lg md:text-xl text-foreground">FrameAI</span>
        </div>

        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <ScrollLink
              key={item.to}
              to={item.to}
              spy
              smooth
              offset={-70}
              duration={600}
              className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer"
            >
              {item.label}
            </ScrollLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-lg border border-border hover:border-primary/40 transition-colors text-muted-foreground hover:text-primary"
            aria-label="Changer le thème"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <ScrollLink
            to="download"
            spy
            smooth
            offset={-70}
            duration={600}
            className="px-5 py-2 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity cursor-pointer"
          >
            Commencer gratuitement
          </ScrollLink>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-lg border border-border text-muted-foreground hover:text-primary transition-colors"
            aria-label="Changer le thème"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            className="text-foreground p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden glass border-t border-border px-4 pb-4">
          {navItems.map((item) => (
            <ScrollLink
              key={item.to}
              to={item.to}
              spy
              smooth
              offset={-70}
              duration={600}
              className="block py-3 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </ScrollLink>
          ))}
          <ScrollLink
            to="download"
            spy
            smooth
            offset={-70}
            duration={600}
            className="block mt-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium text-sm text-center cursor-pointer"
            onClick={() => setMobileOpen(false)}
          >
            Commencer gratuitement
          </ScrollLink>
        </div>
      )}
    </header>
  );
};

export default Header;
