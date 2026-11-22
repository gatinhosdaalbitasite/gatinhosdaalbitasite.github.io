import { useState } from 'react';
import { flushSync } from 'react-dom';
import { Menu, X } from 'lucide-react';
import { SHELTER_CONFIG, NAV_LINKS } from '../../data/shelterData';
import instagramIcon from '../../assets/icons/instagram.svg';
import logoImg from '../../assets/logo-inline.png';

function scrollToHash(href) {
  const id = href.slice(1);
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function handleNavClick(event, href) {
    if (!href.startsWith('#')) return;
    event.preventDefault();
    if (mobileMenuOpen) {
      flushSync(() => setMobileMenuOpen(false));
    }
    scrollToHash(href);
  }

  return (
    <header className="sticky top-0 z-40 bg-albita-white/95 backdrop-blur-md border-b border-albita-ice">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 lg:h-20 flex items-center justify-between gap-8">
        <a
          href="#inicio"
          onClick={(event) => handleNavClick(event, '#inicio')}
          className="flex items-center shrink-0 group"
        >
          <img
            src={logoImg}
            alt={SHELTER_CONFIG.name}
            className="h-11 lg:h-14 w-auto max-w-[62vw] lg:max-w-[280px] object-contain group-hover:opacity-90 transition-opacity"
          />
        </a>

        <nav className="hidden lg:flex items-center gap-4 xl:gap-6 text-sm font-medium text-albita-navy/80 shrink-0">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) => handleNavClick(event, link.href)}
              className="hover:text-albita-coral transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={SHELTER_CONFIG.instagramDmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-albita-navy hover:bg-albita-navy/90 text-albita-white px-4 py-2 rounded-full font-semibold transition-colors shadow-sm"
          >
            <img src={instagramIcon} alt="" className="w-4 h-4" />
            Instagram
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg text-albita-navy hover:bg-albita-ice/60"
          aria-label="Abrir menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-albita-white border-b border-albita-ice px-4 py-4 space-y-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) => handleNavClick(event, link.href)}
              className="block py-1.5 text-albita-navy font-medium"
            >
              {link.label}
            </a>
          ))}
          <a
            href={SHELTER_CONFIG.instagramDmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full bg-albita-navy text-albita-white py-2.5 rounded-xl font-semibold"
          >
            <img src={instagramIcon} alt="" className="w-4 h-4" />
            Falar no Instagram
          </a>
        </div>
      )}
    </header>
  );
}
