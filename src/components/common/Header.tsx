import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { GentricksLogo } from './GentricksLogo';

const navItems = [
  { label: 'About', href: '#our-story' },
  { label: 'Tracks', href: '#ecosystem' },
  { label: 'Events', href: '#events' },
  { label: 'Internships', href: '#opportunities' },
];

function currentSection() {
  const hash = window.location.hash || '#top';
  return hash.startsWith('#events/') ? '#events' : hash;
}

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(currentSection);

  useEffect(() => {
    const onHash = () => {
      setActive(currentSection());
      setIsOpen(false);
    };
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('hashchange', onHash);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  return (
    <header className={'site-header' + (scrolled ? ' is-scrolled' : '') + (isOpen ? ' menu-open' : '')}>
      <div className="wrap header-bar">
        <a href="#top" className="brand" aria-label="Gentricks home">
          <GentricksLogo className="brand-logo" />
        </a>

        <nav id="main-nav" className="main-nav" aria-label="Main">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} aria-current={active === item.href ? 'page' : undefined}>
              {item.label}
            </a>
          ))}
          <a href="#join" className="btn btn-primary btn-sm nav-join">Join the community</a>
        </nav>

        <button
          className="menu-toggle"
          type="button"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="main-nav"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
