import { ClinicImage } from '../components/ClinicImage';
import { DIAGNOSTICS, Language, PageRoute, UI_COPY } from '../data/clinicData';

interface DiagnosticsPageProps {
  lang: Language;
  onNavigate: (page: PageRoute, preselectedService?: string) => void;
}

export function DiagnosticsPage({ lang, onNavigate }: DiagnosticsPageProps) {
  return (
    <>
      <section className="border-b border-light-outline-variant bg-light-surface-container-low py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col gap-4">
          <h1 className="font-display text-display-md-mobile lg:text-display-md text-light-primary">
            {UI_COPY.diagnosticsPage.title[lang]}
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
            {UI_COPY.diagnosticsPage.sub[lang]}
          </p>
        </div>
      </section>

      <section className="bg-light-surface py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {DIAGNOSTICS.map((diag) =>
            diag.image ? (
              <article
                key={diag.id}
                className="flex h-full flex-col justify-between overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-lowest"
              >
                <div>
                  <ClinicImage
                    src={diag.image}
                    alt={diag.imageAlt?.[lang] || diag.title[lang]}
                    className="h-48 w-full object-cover"
                    fallbackIcon={diag.icon}
                  />
                  <div className="flex flex-col gap-2 p-6">
                    <h2 className="font-title text-title-lg text-light-primary">
                      {diag.title[lang]}
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {diag.description[lang]}
                    </p>
                  </div>
                </div>
                <footer className="px-6 py-4 border-t border-light-outline-variant">
                  <button
                    type="button"
                    onClick={() => onNavigate('appointment', diag.key)}
                    className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors duration-state-change"
                  >
                    <span>{UI_COPY.specialtiesPage.cardAction[lang]}</span>
                    <span className="material-symbols-outlined text-title-md rtl:rotate-180" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </footer>
              </article>
            ) : (
              <article
                key={diag.id}
                className="flex h-full flex-col justify-between overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6"
              >
                <div className="flex flex-col gap-3">
                  <header className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-light-secondary-container text-light-on-secondary-container">
                      <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                        {diag.icon}
                      </span>
                    </div>
                    <h2 className="font-title text-title-lg text-light-primary">
                      {diag.title[lang]}
                    </h2>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {diag.description[lang]}
                  </p>
                </div>
                <footer className="pt-4 border-t border-light-outline-variant">
                  <button
                    type="button"
                    onClick={() => onNavigate('appointment', diag.key)}
                    className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors duration-state-change"
                  >
                    <span>{UI_COPY.specialtiesPage.cardAction[lang]}</span>
                    <span className="material-symbols-outlined text-title-md rtl:rotate-180" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </footer>
              </article>
            )
          )}
        </div>
      </section>
    </>
  );
}
