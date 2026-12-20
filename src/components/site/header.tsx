'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './brand';
import { ThemeToggle } from './theme-toggle';
import { LanguageToggle, useI18n } from './i18n';
import { WhatsAppLink, WhatsAppIcon } from './whatsapp';

const NAV = [
  { key: 'products', href: '/products' },
  { key: 'solutions', href: '/solutions' },
  { key: 'services', href: '/services/custom-development' },
  { key: 'pricing', href: '/pricing' },
  { key: 'insights', href: '/insights' },
  { key: 'partners', href: '/partners' },
] as const;

/** Sticky, white header (qontak-style). Primary CTA uses the forest brand color with AA contrast. */
export function Header() {
  const { t } = useI18n();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const cta = (
    <WhatsAppLink text={t.wa.general} label="header" className="btn-primary">
      <WhatsAppIcon size={16} /> {t.common.whatsapp}
    </WhatsAppLink>
  );
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/95 text-fg shadow-[0_1px_0_rgba(16,44,37,.04)] backdrop-blur-xl">
      <div className="container-shell flex h-[76px] items-center justify-between gap-4">
        <Logo tone="dark" />
        <nav aria-label={t.nav.main} className="hidden items-center gap-6 xl:gap-7 lg:flex">
          {NAV.map((l) => {
            const active = path === l.href || path.startsWith(l.href + '/');
            return (
              <Link key={l.href} href={l.href} aria-current={active ? 'page' : undefined} className={`text-sm font-medium transition hover:text-accent ${active ? 'text-accent' : 'text-muted'}`}>
                {t.nav[l.key]}
              </Link>
            );
          })}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <LanguageToggle tone="light" />
          <ThemeToggle className="text-muted hover:bg-soft" labels={{ light: t.nav.themeLight, dark: t.nav.themeDark }} />
          {cta}
        </div>
        <div className="flex items-center gap-1.5 lg:hidden">
          <LanguageToggle tone="light" />
          <button className="grid h-11 w-11 place-items-center rounded-full hover:bg-soft" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? t.nav.closeMenu : t.nav.openMenu}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label={t.nav.mobile} className="border-t border-line bg-surface px-5 pb-6 pt-2 lg:hidden">
          {NAV.map((l) => (
            <Link key={l.href} className="block border-b border-line py-3.5 text-fg" href={l.href}>{t.nav[l.key]}</Link>
          ))}
          <div className="mt-5 flex items-center justify-between gap-3">{cta}<ThemeToggle className="text-muted hover:bg-soft" labels={{ light: t.nav.themeLight, dark: t.nav.themeDark }} /></div>
        </nav>
      )}
    </header>
  );
}
