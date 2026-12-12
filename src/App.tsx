import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Language, PageRoute } from './data/clinicData';
import { AppointmentPage } from './pages/AppointmentPage';
import { ContactPage } from './pages/ContactPage';
import { DiagnosticsPage } from './pages/DiagnosticsPage';
import { HomePage } from './pages/HomePage';
import { SpecialtiesPage } from './pages/SpecialtiesPage';
import { TeamPage } from './pages/TeamPage';

const ROUTE_HASH_MAP: Record<PageRoute, string> = {
  home: '#/',
  specialties: '#/specialites',
  diagnostics: '#/diagnostic',
  team: '#/equipe',
  appointment: '#/rendez-vous',
  contact: '#/contact',
};

function parseRouteFromHash(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash.startsWith('specialites')) return 'specialties';
  if (hash.startsWith('diagnostic')) return 'diagnostics';
  if (hash.startsWith('equipe')) return 'team';
  if (hash.startsWith('rendez-vous')) return 'appointment';
  if (hash.startsWith('contact')) return 'contact';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => parseRouteFromHash());
  const [lang, setLang] = useState<Language>('fr');
  const [preselectedService, setPreselectedService] = useState<string>('');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parseRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageRoute, serviceKey?: string) => {
    setPreselectedService(serviceKey ?? '');
    setCurrentPage(page);
    const nextHash = ROUTE_HASH_MAP[page];
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        currentPage={currentPage}
        lang={lang}
        onChangeLang={setLang}
        onNavigate={(page) => handleNavigate(page)}
      />

      <main className="flex-1 flex flex-col">
        {currentPage === 'home' && (
          <HomePage lang={lang} onNavigate={handleNavigate} />
        )}
        {currentPage === 'specialties' && (
          <SpecialtiesPage lang={lang} onNavigate={handleNavigate} />
        )}
        {currentPage === 'diagnostics' && (
          <DiagnosticsPage lang={lang} onNavigate={handleNavigate} />
        )}
        {currentPage === 'team' && (
          <TeamPage lang={lang} onNavigate={handleNavigate} />
        )}
        {currentPage === 'appointment' && (
          <AppointmentPage
            lang={lang}
            preselectedService={preselectedService}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage lang={lang} onNavigate={handleNavigate} />
        )}
      </main>

      <Footer lang={lang} onNavigate={(page) => handleNavigate(page)} />
    </div>
  );
}
