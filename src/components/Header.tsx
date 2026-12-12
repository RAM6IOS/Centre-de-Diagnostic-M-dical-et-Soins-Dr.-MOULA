import { useState } from 'react';
import { Language, PageRoute, UI_COPY } from '../data/clinicData';
import { ClinicLogo } from './ClinicLogo';

interface HeaderProps {
  currentPage: PageRoute;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onNavigate: (page: PageRoute) => void;
}

export function Header({ currentPage, lang, onChangeLang, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { route: PageRoute; label: string }[] = [
    { route: 'home', label: UI_COPY.nav.home[lang] },
    { route: 'specialties', label: UI_COPY.nav.specialties[lang] },
    { route: 'diagnostics', label: UI_COPY.nav.diagnostics[lang] },
    { route: 'team', label: UI_COPY.nav.team[lang] },
    { route: 'contact', label: UI_COPY.nav.contact[lang] },
  ];

  const handleNav = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-light-outline-variant bg-light-surface">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:gap-8 lg:py-4">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 text-start whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary rounded-md"
        >
          <ClinicLogo size="md" />
          <span className="font-headline text-title-md text-light-primary whitespace-nowrap shrink-0">
            {UI_COPY.brandName[lang]}
          </span>
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => {
            const active = currentPage === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                aria-current={active ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 font-label text-label-lg pb-1 transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-secondary ${
                  active
                    ? 'text-light-secondary border-b-2 border-light-secondary'
                    : 'text-light-on-surface-variant hover:text-light-primary border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language switcher + Primary CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-low p-0.5 sm:p-1"
            role="group"
            aria-label="Choix de la langue"
          >
            {(['fr', 'ar', 'en'] as Language[]).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  aria-pressed={active}
                  className={`rounded-full px-2.5 py-1 sm:px-3 font-label text-label-sm uppercase transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => handleNav('appointment')}
            className="hidden sm:inline-flex items-center justify-center gap-2 rounded bg-light-primary px-5 py-2.5 text-light-on-primary transition-colors duration-state-change hover:bg-light-primary-container whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              calendar_month
            </span>
            <span className="font-label text-label-lg">{UI_COPY.nav.ctaRdv[lang]}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded border border-light-outline-variant bg-light-surface text-light-primary shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <nav
          aria-label="Menu mobile"
          className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-low px-4 py-4 flex flex-col gap-2"
        >
          {navItems.map((item) => {
            const active = currentPage === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`text-start py-2 px-2 rounded font-label text-label-lg transition-colors ${
                  active
                    ? 'text-light-secondary bg-light-surface'
                    : 'text-light-primary hover:bg-light-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleNav('appointment')}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded bg-light-primary px-4 py-3 font-label text-label-lg text-light-on-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              calendar_month
            </span>
            <span>{UI_COPY.nav.ctaRdv[lang]}</span>
          </button>
        </nav>
      )}
    </header>
  );
}
