import React, { useEffect, useState } from 'react';
import { Sparkles, UserRoundPen } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export default function Navbar({ visitorName, onEditName }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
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
      className={`fixed top-0 right-0 left-0 z-40 bg-[#14213D] border-b border-[#D4A373]/35 transition-all duration-300 ${
        scrolled ? 'py-2.5 shadow-[0_8px_28px_rgba(20,33,61,0.28)]' : 'py-3.5 shadow-[0_4px_18px_rgba(20,33,61,0.18)]'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#welcome"
          className="flex items-center gap-2 text-sm font-semibold tracking-wide text-[#F7F5F0] transition hover:text-[#D4A373]"
        >
          <Sparkles className="h-4 w-4 text-[#D4A373]" />
          <span className="font-display text-xs tracking-[0.16em] uppercase sm:text-sm">
            {SITE_CONFIG.siteName}
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {quickLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-xs font-medium tracking-wider text-[#F7F5F0]/85 uppercase transition hover:text-[#D4A373]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          onClick={onEditName}
          className="flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D4A373]/60 bg-[#D4A373]/15 px-3.5 py-1.5 text-xs font-semibold text-[#F7F5F0] transition hover:bg-[#D4A373] hover:text-[#14213D]"
        >
          <UserRoundPen className="h-3.5 w-3.5 text-[#D4A373] transition group-hover:text-[#14213D]" />
          <span className="max-w-[96px] truncate sm:max-w-[140px]">
            {visitorName ? visitorName : 'Set Name'}
          </span>
        </button>
      </div>
    </header>
  );
}
