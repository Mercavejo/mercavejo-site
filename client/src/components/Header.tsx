import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();

  const navLinks = [
    { label: 'Serviços', href: '/#services' },
    { label: 'Portfólio', href: '/#portfolio' },
    { label: 'Podcast', href: '/podcast' },
  ];

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    
    if (href.startsWith('/#')) {
      const id = href.replace('/#', '');
      if (location !== '/') {
        setLocation('/');
        // Pequeno delay para garantir que a Home carregou antes de scrollar
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      setLocation(href);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0F3A7D] border-b border-white/10">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#d4b67b] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0F3A7D]"
      >
        Pular para o conteúdo
      </a>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
            <a 
              href="/" 
              onClick={(e) => { e.preventDefault(); handleNavClick('/'); }}
              className="flex items-center gap-2 flex-shrink-0"
            >
              <img
                src="/images/logo.webp"
                alt="Mercavejo"
                className="h-14 w-14 rounded-full object-cover ring-1 ring-white/20"
              />
            </a>

            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="text-white/90 hover:text-[#d4b67b] font-medium transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="hidden md:block">
              <Button
                className="bg-[#d4b67b] hover:bg-[#c9a36a] text-[#0F3A7D] font-semibold px-6 py-2.5 rounded-lg transition-colors duration-200"
                onClick={() => handleNavClick('/#contact')}
              >
                Solicite um Orçamento
              </Button>
            </div>

            <button
              type="button"
              className="md:hidden min-h-11 min-w-11 inline-flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-white" />
              ) : (
                <Menu className="w-6 h-6 text-white" />
              )}
            </button>
          </div>

          {isMenuOpen && (
            <nav className="md:hidden pb-6 pt-4 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="block text-white/85 hover:text-[#d4b67b] font-medium py-2 transition-colors"
                >
                  {link.label}
                </a>
              ))}

              <Button
                className="w-full bg-[#d4b67b] hover:bg-[#c9a36a] text-[#0F3A7D] font-semibold py-2.5 rounded-lg transition-colors duration-200"
                onClick={() => handleNavClick('/#contact')}
              >
                Solicite um Orçamento
              </Button>
            </nav>
          )}
        </div>
    </header>
  );
}
