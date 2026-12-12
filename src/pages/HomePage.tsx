import { ClinicImage } from '../components/ClinicImage';
import {
  CLINIC_CONTACT,
  CLINIC_IMAGES,
  DIAGNOSTICS,
  Language,
  PageRoute,
  SPECIALTIES,
  UI_COPY,
} from '../data/clinicData';

interface HomePageProps {
  lang: Language;
  onNavigate: (page: PageRoute, preselectedService?: string) => void;
}

export function HomePage({ lang, onNavigate }: HomePageProps) {
  const featuredSpecialties = SPECIALTIES.filter((s) => s.featured);
  const featuredDiagnostics = DIAGNOSTICS.filter((d) => d.featuredOnHome);
  const featuredPoles = SPECIALTIES.filter((s) =>
    ['cardiologie', 'pediatrie', 'gynecologie'].includes(s.id)
  );

  return (
    <>
      {/* Hero Section */}
      <section className="bg-light-surface border-b border-light-outline-variant">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-10 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <div className="flex flex-col justify-center gap-6 lg:col-span-6">
            <div className="inline-flex w-fit items-center gap-2 text-light-secondary">
              <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                location_on
              </span>
              <span className="font-label text-label-sm">
                {CLINIC_CONTACT.addressShort[lang]}
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-primary text-balance">
              {UI_COPY.home.heroTitle[lang]}
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              {UI_COPY.home.heroSub[lang]}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('appointment')}
                className="inline-flex items-center justify-center gap-2 rounded bg-light-primary px-6 py-3.5 text-light-on-primary transition-colors duration-state-change hover:bg-light-primary-container whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg">
                  {UI_COPY.home.heroCtaPrimary[lang]}
                </span>
                <span className="material-symbols-outlined text-title-md rtl:rotate-180" aria-hidden="true">
                  arrow_forward
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('diagnostics')}
                className="inline-flex items-center justify-center gap-2 rounded border border-light-outline-variant bg-light-surface px-6 py-3.5 text-light-primary transition-colors duration-state-change hover:bg-light-surface-container-low whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg">
                  {UI_COPY.home.heroCtaSecondary[lang]}
                </span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-low">
              <ClinicImage
                src={CLINIC_IMAGES.hero}
                alt={UI_COPY.home.heroImageAlt[lang]}
                className="h-64 sm:h-80 lg:h-full lg:min-h-[384px] w-full object-cover"
                fallbackIcon="local_hospital"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Medical Center Introduction */}
      <section className="bg-light-surface-container-low py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface">
              <ClinicImage
                src={CLINIC_IMAGES.consultation}
                alt={UI_COPY.home.introImageAlt[lang]}
                className="h-72 w-full object-cover"
                fallbackIcon="medical_services"
              />
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-7">
            <h2 className="font-headline text-headline-lg text-light-primary text-balance">
              {UI_COPY.home.introTitle[lang]}
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {UI_COPY.home.introBody[lang]}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="rounded-md border border-light-outline-variant bg-light-surface p-4">
                <p className="font-headline text-headline-md text-light-primary tabular-nums">9</p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {UI_COPY.home.statSpec[lang]}
                </p>
              </div>
              <div className="rounded-md border border-light-outline-variant bg-light-surface p-4">
                <p className="font-headline text-headline-md text-light-primary tabular-nums">6</p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {UI_COPY.home.statDiag[lang]}
                </p>
              </div>
              <div className="rounded-md border border-light-outline-variant bg-light-surface p-4">
                <p className="font-headline text-headline-md text-light-secondary" dir="ltr">
                  FR / AR / EN
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {UI_COPY.home.statLang[lang]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Medical Specialties */}
      <section className="bg-light-surface py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col gap-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-lg text-light-primary">
                {UI_COPY.home.specTitle[lang]}
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
                {UI_COPY.home.specSub[lang]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('specialties')}
              className="inline-flex items-center gap-2 font-label text-label-lg text-light-secondary hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>{UI_COPY.home.specAll[lang]}</span>
              <span className="material-symbols-outlined text-title-md rtl:rotate-180" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {featuredSpecialties.map((spec) => (
              <article
                key={spec.id}
                onClick={() => onNavigate('appointment', spec.key)}
                className="group flex h-full cursor-pointer flex-col gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 transition-colors duration-state-change hover:border-light-secondary"
              >
                <header className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-light-secondary-container text-light-on-secondary-container">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                      {spec.icon}
                    </span>
                  </div>
                  <h3 className="font-title text-title-lg text-light-primary group-hover:text-light-secondary transition-colors">
                    {spec.title[lang]}
                  </h3>
                </header>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {spec.homeDescription[lang]}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Diagnostic & Imaging Services */}
      <section className="bg-light-surface-container-low py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col gap-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-lg text-light-primary">
                {UI_COPY.home.diagTitle[lang]}
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
                {UI_COPY.home.diagSub[lang]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('diagnostics')}
              className="inline-flex items-center gap-2 font-label text-label-lg text-light-secondary hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>{UI_COPY.home.diagAll[lang]}</span>
              <span className="material-symbols-outlined text-title-md rtl:rotate-180" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {featuredDiagnostics.map((diag) => (
              <button
                key={diag.id}
                type="button"
                onClick={() => onNavigate('diagnostics')}
                className="flex h-full flex-col overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-start transition-colors duration-state-change hover:border-light-secondary"
              >
                <ClinicImage
                  src={diag.image || CLINIC_IMAGES.scanner}
                  alt={diag.imageAlt?.[lang] || diag.title[lang]}
                  className="h-48 w-full object-cover"
                  fallbackIcon={diag.icon}
                />
                <div className="flex flex-col gap-2 p-6">
                  <h3 className="font-title text-title-lg text-light-primary">
                    {(diag.homeTitle || diag.title)[lang]}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {(diag.homeDescription || diag.description)[lang]}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Doctors / Poles */}
      <section className="bg-light-surface py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col gap-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-lg text-light-primary">
                {UI_COPY.home.teamTitle[lang]}
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
                {UI_COPY.home.teamSub[lang]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('team')}
              className="inline-flex items-center gap-2 font-label text-label-lg text-light-secondary hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>{UI_COPY.home.teamAll[lang]}</span>
              <span className="material-symbols-outlined text-title-md rtl:rotate-180" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {featuredPoles.map((pole) => (
              <article
                key={pole.id}
                className="flex h-full flex-col justify-between gap-4 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6"
              >
                <div className="flex flex-col gap-3">
                  <header className="flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-title text-title-lg text-light-primary">
                        {pole.poleTitle[lang]}
                      </h3>
                      <span className="font-label text-label-sm text-light-secondary whitespace-nowrap shrink-0">
                        {UI_COPY.teamPage.byAppointment[lang]}
                      </span>
                    </div>
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      {pole.doctorTitle[lang]}
                    </p>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {pole.poleSummary[lang]}
                  </p>
                </div>
                <footer className="pt-3 border-t border-light-outline-variant">
                  <button
                    type="button"
                    onClick={() => onNavigate('appointment', pole.key)}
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
        </div>
      </section>

      {/* Appointment CTA Banner */}
      <section className="bg-light-primary-container py-14 text-light-on-primary-container">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg text-light-on-primary-container">
              {UI_COPY.home.ctaBannerTitle[lang]}
            </h2>
            <p className="font-body text-body-lg text-light-on-primary-container opacity-90 max-w-2xl">
              {UI_COPY.home.ctaBannerSub[lang]}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('appointment')}
              className="inline-flex items-center gap-2 rounded bg-light-surface px-6 py-3.5 font-label text-label-lg text-light-primary hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                calendar_month
              </span>
              <span>{UI_COPY.nav.ctaRdv[lang]}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded border border-light-outline-variant px-6 py-3.5 font-label text-label-lg text-light-on-primary-container hover:bg-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                location_on
              </span>
              <span>{UI_COPY.home.ctaContact[lang]}</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
