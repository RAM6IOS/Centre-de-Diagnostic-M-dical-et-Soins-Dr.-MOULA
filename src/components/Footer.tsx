import { CLINIC_CONTACT, Language, PageRoute, UI_COPY } from '../data/clinicData';
import { ClinicLogo } from './ClinicLogo';

interface FooterProps {
  lang: Language;
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface-container-low">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-12 md:grid-cols-3">
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex w-fit items-center gap-3 text-start"
          >
            <ClinicLogo size="sm" />
            <span className="font-headline text-title-md text-light-primary">
              {UI_COPY.brandName[lang]}
            </span>
          </button>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {UI_COPY.footer.desc[lang]}
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-title text-title-md text-light-primary">
            {UI_COPY.footer.addressTitle[lang]}
          </h3>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {CLINIC_CONTACT.address[lang]}
          </p>
          <p className="font-mono text-mono-sm text-light-primary tabular-nums" dir="ltr">
            {UI_COPY.footer.receptionLabel[lang]} {CLINIC_CONTACT.phonePrimary}
          </p>
          <p className="font-mono text-mono-sm text-light-secondary tabular-nums" dir="ltr">
            WhatsApp : {CLINIC_CONTACT.phoneMobile}
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-title text-title-md text-light-primary">
            {UI_COPY.footer.navTitle[lang]}
          </h3>
          <div className="grid grid-cols-2 gap-2 font-body text-body-md text-light-on-surface-variant">
            <button
              type="button"
              onClick={() => onNavigate('specialties')}
              className="text-start hover:text-light-primary transition-colors"
            >
              {UI_COPY.nav.specialties[lang]}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('diagnostics')}
              className="text-start hover:text-light-primary transition-colors"
            >
              {UI_COPY.nav.diagnostics[lang]}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('team')}
              className="text-start hover:text-light-primary transition-colors"
            >
              {UI_COPY.nav.team[lang]}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('appointment')}
              className="text-start hover:text-light-primary transition-colors"
            >
              {UI_COPY.nav.ctaRdv[lang]}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="text-start hover:text-light-primary transition-colors"
            >
              {UI_COPY.footer.navPlan[lang]}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
