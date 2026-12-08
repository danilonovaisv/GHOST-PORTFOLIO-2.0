'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Download } from 'lucide-react';
import { useLocale } from '@/providers/LocaleProvider';
import { OWNER_CONTACT } from '@/lib/data/profile';

/**
 * Lean Floating Header (4 Core Links + PT/EN Switcher + CV Download)
 * Confirmed by Owner in Discovery Blocks A2, B1, B2, I1.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useLocale();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const navItems = [
    { href: '/', label: t.nav.home },
    { href: '/sobre', label: t.nav.sobre },
    { href: '/portfolio', label: t.nav.portfolio },
    { href: '/contato', label: t.nav.contato },
  ];

  return (
    <header
      style={{ zIndex: 'var(--z-layer-header)' }}
      className="fixed top-0 left-0 right-0 w-full px-4 pt-4 md:px-8 md:pt-6 pointer-events-none"
    >
      <div className="max-w-[1680px] mx-auto flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          href="/"
          aria-label="Danilo Novais — Home"
          className="pointer-events-auto inline-flex items-center gap-3 rounded-full bg-[#040013]/80 backdrop-blur-md border border-white/10 px-4 py-2.5 transition-colors hover:border-[#0048ff]"
        >
          <img
            src="/icons/LogoLight.svg"
            alt="Danilo Novais"
            className="h-6 w-auto object-contain"
          />
        </Link>

        {/* Lean Desktop Navigation Pill */}
        <nav
          aria-label="Navegação principal"
          className="pointer-events-auto hidden lg:flex items-center gap-1 rounded-full bg-[#040013]/85 backdrop-blur-md border border-white/10 px-3 py-1.5 shadow-2xl"
        >
          {navItems.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname?.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#0048ff] text-[#fcffff]'
                    : 'text-[#e2e6f0] hover:text-[#4fe6ff]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: PT/EN Language Switcher + Mobile Menu Toggle */}
        <div className="pointer-events-auto flex items-center gap-2">
          <div
            role="group"
            aria-label={t.nav.switchLabel}
            className="inline-flex items-center rounded-full bg-[#040013]/85 backdrop-blur-md border border-white/15 p-1"
          >
            <button
              type="button"
              onClick={() => setLocale('pt')}
              aria-pressed={locale === 'pt'}
              className={`px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider transition-colors ${
                locale === 'pt'
                  ? 'bg-[#0048ff] text-white font-bold'
                  : 'text-[#b4b8c5] hover:text-white'
              }`}
            >
              PT
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
              className={`px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider transition-colors ${
                locale === 'en'
                  ? 'bg-[#0048ff] text-white font-bold'
                  : 'text-[#b4b8c5] hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu-panel"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-full bg-[#040013]/85 backdrop-blur-md border border-white/15 text-white hover:border-[#0048ff]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Fullscreen Overlay Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu-panel"
          className="pointer-events-auto lg:hidden mt-3 rounded-3xl bg-[#040013]/95 backdrop-blur-xl border border-white/15 p-6 shadow-2xl"
        >
          <nav
            aria-label="Navegação mobile"
            className="flex flex-col space-y-3"
          >
            {navItems.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-2xl text-lg font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#0048ff] text-white'
                      : 'text-[#e2e6f0] hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-3 border-t border-white/10">
              <a
                href={OWNER_CONTACT.cvPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl text-sm font-mono uppercase tracking-wider text-[#4fe6ff] hover:bg-white/5 w-full"
              >
                <Download className="h-4 w-4" />
                {t.nav.cvDownload}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
