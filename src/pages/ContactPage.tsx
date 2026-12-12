import { CLINIC_CONTACT, Language, PageRoute, UI_COPY } from '../data/clinicData';

interface ContactPageProps {
  lang: Language;
  onNavigate: (page: PageRoute) => void;
}

export function ContactPage({ lang, onNavigate }: ContactPageProps) {
  return (
    <>
      <section className="border-b border-light-outline-variant bg-light-surface-container-low py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col gap-3">
          <h1 className="font-display text-display-md-mobile lg:text-display-md text-light-primary">
            {UI_COPY.contactPage.title[lang]}
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
            {UI_COPY.contactPage.sub[lang]}
          </p>
        </div>
      </section>

      <section className="bg-light-surface py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
          {/* Contact Details */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <article className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-light-secondary-container text-light-on-secondary-container">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    location_on
                  </span>
                </div>
                <div>
                  <h2 className="font-title text-title-lg text-light-primary">
                    {UI_COPY.contactPage.addressCardTitle[lang]}
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {UI_COPY.contactPage.addressCardSub[lang]}
                  </p>
                </div>
              </div>
              <p className="font-body text-body-lg text-light-on-surface">
                {CLINIC_CONTACT.address[lang]}
              </p>
            </article>

            <article className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-light-secondary-container text-light-on-secondary-container">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    call
                  </span>
                </div>
                <div>
                  <h2 className="font-title text-title-lg text-light-primary">
                    {UI_COPY.contactPage.phoneCardTitle[lang]}
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {UI_COPY.contactPage.phoneCardSub[lang]}
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-1" dir="ltr">
                <p className="font-mono text-title-md text-light-primary tabular-nums">
                  {CLINIC_CONTACT.phonePrimary}
                </p>
                <p className="font-mono text-title-md text-light-primary tabular-nums">
                  {CLINIC_CONTACT.phoneMobile}
                </p>
              </div>
            </article>

            <article className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-light-secondary-container text-light-on-secondary-container">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    chat
                  </span>
                </div>
                <div>
                  <h2 className="font-title text-title-lg text-light-primary">
                    {UI_COPY.contactPage.whatsappTitle[lang]}
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {UI_COPY.contactPage.whatsappSub[lang]}
                  </p>
                </div>
              </div>
              <a
                href={CLINIC_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center justify-center gap-2 rounded bg-light-secondary px-5 py-3 text-light-on-secondary transition-colors duration-state-change hover:opacity-90"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span className="font-label text-label-lg">
                  {UI_COPY.contactPage.whatsappBtn[lang]}
                </span>
              </a>
            </article>
          </div>

          {/* Google Maps Location Panel */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex h-full min-h-96 flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface-container-low p-6">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-headline text-headline-md text-light-primary">
                    {UI_COPY.contactPage.mapTitle[lang]}
                  </h2>
                  <span className="font-label text-label-sm text-light-secondary whitespace-nowrap shrink-0">
                    {UI_COPY.brandLocation[lang]}
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant text-balance">
                  {CLINIC_CONTACT.addressShort[lang]}
                </p>
              </div>

              <div className="my-6 flex flex-1 flex-col items-center justify-center gap-4 rounded-lg border border-light-outline-variant bg-light-surface p-8 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-light-primary text-light-on-primary">
                  <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
                    location_on
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="font-title text-title-lg text-light-primary">
                    {UI_COPY.home.heroTitle[lang]}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {CLINIC_CONTACT.addressShort[lang]}
                  </p>
                </div>
                <a
                  href={CLINIC_CONTACT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded bg-light-primary px-5 py-3 font-label text-label-lg text-light-on-primary hover:bg-light-primary-container transition-colors"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    directions
                  </span>
                  <span>{UI_COPY.contactPage.mapBtn[lang]}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-light-outline-variant pt-4">
                <p className="font-body text-body-md text-light-on-surface-variant text-balance">
                  {UI_COPY.contactPage.mapFooterNote[lang]}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('appointment')}
                  className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-secondary hover:text-light-primary transition-colors"
                >
                  <span>{UI_COPY.specialtiesPage.cardAction[lang]}</span>
                  <span className="material-symbols-outlined text-title-md rtl:rotate-180" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
