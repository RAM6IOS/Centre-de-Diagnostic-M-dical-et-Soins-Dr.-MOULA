import { useState } from 'react';
import { Language, PageRoute, SPECIALTIES, UI_COPY } from '../data/clinicData';

interface TeamPageProps {
  lang: Language;
  onNavigate: (page: PageRoute, preselectedService?: string) => void;
}

export function TeamPage({ lang, onNavigate }: TeamPageProps) {
  const [selectedSpec, setSelectedSpec] = useState<string>('all');

  const filteredDoctors =
    selectedSpec === 'all'
      ? SPECIALTIES
      : SPECIALTIES.filter((s) => s.key === selectedSpec);

  return (
    <>
      <section className="border-b border-light-outline-variant bg-light-surface-container-low py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-3">
            <h1 className="font-display text-display-md-mobile lg:text-display-md text-light-primary">
              {UI_COPY.teamPage.title[lang]}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
              {UI_COPY.teamPage.sub[lang]}
            </p>
          </div>
          <div className="w-full md:w-72 shrink-0">
            <label htmlFor="filter-spec" className="sr-only">
              {UI_COPY.teamPage.filterLabel[lang]}
            </label>
            <select
              id="filter-spec"
              value={selectedSpec}
              onChange={(e) => setSelectedSpec(e.target.value)}
              className="w-full rounded border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none focus:ring-1 focus:ring-light-secondary"
            >
              <option value="all">{UI_COPY.teamPage.filterAll[lang]}</option>
              {SPECIALTIES.map((spec) => (
                <option key={spec.id} value={spec.key}>
                  {spec.title[lang]}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="bg-light-surface py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredDoctors.map((doc) => (
            <article
              key={doc.id}
              className="flex h-full flex-col justify-between gap-4 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6"
            >
              <div className="flex flex-col gap-3">
                <header className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-title text-title-lg text-light-primary">
                      {doc.doctorTitle[lang]}
                    </h2>
                    <p className="font-label text-label-sm text-light-secondary">
                      {doc.title[lang]}
                    </p>
                  </div>
                  <span className="font-label text-label-sm text-light-secondary whitespace-nowrap shrink-0">
                    {UI_COPY.teamPage.byAppointment[lang]}
                  </span>
                </header>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {UI_COPY.teamPage.availability[lang]}
                </p>
              </div>
              <footer className="pt-3 border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => onNavigate('appointment', doc.key)}
                  className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors duration-state-change"
                >
                  <span>{UI_COPY.specialtiesPage.cardAction[lang]}</span>
                  <span className="material-symbols-outlined text-title-md rtl:rotate-180" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </footer>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
