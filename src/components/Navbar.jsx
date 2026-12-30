import React, { useEffect, useState } from 'react';
import { Sparkles, UserRoundPen } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export default function Navbar({ visitorName, onEditName }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const quickLinks = [
    { id: 'countdown', label: 'Countdown' },
    { id: 'letter', label: 'Letter' },
    { id: 'wishes', label: 'Wishes' },
    { id: 'wheel', label: 'Games' },
    { id: 'memories', label: 'Memories' },
    { id: 'finale', label: 'Finale' },
  ];

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#050816]/80 py-2.5 backdrop-blur-xl'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#welcome"
          className="flex items-center gap-2 text-sm font-semibold tracking-wide text-amber-200 transition hover:text-amber-100"
        >
          <Sparkles className="h-4 w-4 text-amber-300" />
          <span className="font-display text-xs tracking-[0.16em] uppercase sm:text-sm">
            {SITE_CONFIG.siteName}
          </span>
        </a>

        <nav className="hidden items-center gap-5 md:flex">
          {quickLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-xs font-medium tracking-wider text-slate-300 uppercase transition hover:text-amber-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          onClick={onEditName}
          className="glass-card flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-amber-200 transition hover:border-amber-300/50 hover:bg-white/10"
        >
          <UserRoundPen className="h-3.5 w-3.5 text-amber-300" />
          <span className="max-w-[96px] truncate sm:max-w-[140px]">
            {visitorName ? visitorName : 'Set Name'}
          </span>
        </button>
      </div>
    </header>
  );
}
