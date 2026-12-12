import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  CLINIC_CONTACT,
  DIAGNOSTICS,
  Language,
  PageRoute,
  SPECIALTIES,
  UI_COPY,
} from '../data/clinicData';

interface AppointmentRequest {
  id: string;
  service: string;
  doctor: string;
  date: string;
  name: string;
  phone: string;
  createdAt: string;
}

interface AppointmentPageProps {
  lang: Language;
  preselectedService?: string;
  onNavigate: (page: PageRoute) => void;
}

const STORAGE_KEY = 'centre_moula_appointment_requests';

export function AppointmentPage({
  lang,
  preselectedService = '',
  onNavigate,
}: AppointmentPageProps) {
  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);

  const [service, setService] = useState<string>(preselectedService);
  const [doctor, setDoctor] = useState<string>(
    UI_COPY.appointmentPage.doctorOptions[0].value
  );
  const [date, setDate] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<AppointmentRequest | null>(null);
  const [recentRequests, setRecentRequests] = useState<AppointmentRequest[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as AppointmentRequest[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setConfirmed(null);
      const isDiagnostic = DIAGNOSTICS.some((d) => d.key === preselectedService);
      if (preselectedService === "Laboratoire d'analyses médicales") {
        setDoctor('Équipe du laboratoire');
      } else if (isDiagnostic) {
        setDoctor("Équipe d'imagerie médicale");
      } else {
        setDoctor('Médecin spécialiste disponible du pôle');
      }
    }
  }, [preselectedService]);

  const getServiceLabel = (key: string) => {
    const spec = SPECIALTIES.find((s) => s.key === key);
    if (spec) return spec.title[lang];
    const diag = DIAGNOSTICS.find((d) => d.key === key);
    if (diag) return diag.title[lang];
    return key;
  };

  const getDoctorLabel = (val: string) => {
    const found = UI_COPY.appointmentPage.doctorOptions.find((o) => o.value === val);
    return found ? found[lang] : val;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 8) {
      setErrorMsg(UI_COPY.appointmentPage.validationErrorPhone[lang]);
      return;
    }

    if (!date || date < todayStr) {
      setErrorMsg(UI_COPY.appointmentPage.validationErrorDate[lang]);
      return;
    }

    const request: AppointmentRequest = {
      id: `RDV-${Date.now().toString().slice(-6)}`,
      service,
      doctor,
      date,
      name: name.trim(),
      phone: phone.trim(),
      createdAt: new Date().toISOString(),
    };

    const updated = [request, ...recentRequests].slice(0, 5);
    setRecentRequests(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage quota issues
    }
    setConfirmed(request);
  };

  const handleReset = () => {
    setService('');
    setDoctor(UI_COPY.appointmentPage.doctorOptions[0].value);
    setDate('');
    setName('');
    setPhone('');
    setErrorMsg(null);
    setConfirmed(null);
  };

  const handleClearRecent = () => {
    setRecentRequests([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <div className="flex-1 bg-light-surface-container-low py-8 lg:py-12">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Booking Form Column */}
        <section className="lg:col-span-7">
          {!confirmed ? (
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 sm:p-8">
              <div className="mb-8 flex flex-col gap-2">
                <h1 className="font-display text-display-md-mobile lg:text-display-md text-light-primary">
                  {UI_COPY.appointmentPage.title[lang]}
                </h1>
                <p className="font-body text-body-lg text-light-on-surface-variant">
                  {UI_COPY.appointmentPage.sub[lang]}
                </p>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="mb-6 flex items-center gap-3 rounded-md border border-light-error bg-light-error/5 px-4 py-3 text-light-error"
                >
                  <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                    error
                  </span>
                  <p className="font-body text-body-md">{errorMsg}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-lg text-light-primary">
                    {UI_COPY.appointmentPage.serviceLabel[lang]}
                  </span>
                  <select
                    required
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none focus:ring-1 focus:ring-light-secondary"
                  >
                    <option value="" disabled>
                      {UI_COPY.appointmentPage.servicePlaceholder[lang]}
                    </option>
                    <optgroup label={UI_COPY.appointmentPage.groupSpecs[lang]}>
                      {SPECIALTIES.map((spec) => (
                        <option key={spec.id} value={spec.key}>
                          {spec.title[lang]}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label={UI_COPY.appointmentPage.groupDiag[lang]}>
                      {DIAGNOSTICS.map((diag) => (
                        <option key={diag.id} value={diag.key}>
                          {diag.title[lang]}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-lg text-light-primary">
                    {UI_COPY.appointmentPage.doctorLabel[lang]}
                  </span>
                  <select
                    value={doctor}
                    onChange={(e) => setDoctor(e.target.value)}
                    className="w-full rounded border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none focus:ring-1 focus:ring-light-secondary"
                  >
                    {UI_COPY.appointmentPage.doctorOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt[lang]}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-lg text-light-primary">
                    {UI_COPY.appointmentPage.dateLabel[lang]}
                  </span>
                  <input
                    type="date"
                    required
                    min={todayStr}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded border border-light-outline-variant bg-light-surface px-4 py-3 font-mono text-mono-sm text-light-on-surface focus:border-light-secondary focus:outline-none focus:ring-1 focus:ring-light-secondary"
                  />
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {UI_COPY.appointmentPage.dateNote[lang]}
                  </span>
                </label>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-lg text-light-primary">
                      {UI_COPY.appointmentPage.nameLabel[lang]}
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={UI_COPY.appointmentPage.namePlaceholder[lang]}
                      className="w-full rounded border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-secondary focus:outline-none focus:ring-1 focus:ring-light-secondary"
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-lg text-light-primary">
                      {UI_COPY.appointmentPage.phoneLabel[lang]}
                    </span>
                    <div className="relative flex items-center" dir="ltr">
                      <span
                        className="pointer-events-none absolute left-3 text-light-on-surface-variant"
                        aria-hidden="true"
                      >
                        <span className="material-symbols-outlined text-title-md">call</span>
                      </span>
                      <input
                        type="tel"
                        required
                        inputMode="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="0550 XX XX XX"
                        className="w-full rounded border border-light-outline-variant bg-light-surface pl-10 pr-4 py-3 font-mono text-mono-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-secondary focus:outline-none focus:ring-1 focus:ring-light-secondary"
                      />
                    </div>
                  </label>
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded bg-light-primary px-6 py-4 text-light-on-primary transition-colors duration-state-change hover:bg-light-primary-container"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    check_circle
                  </span>
                  <span className="font-label text-label-lg">
                    {UI_COPY.appointmentPage.submitBtn[lang]}
                  </span>
                </button>
              </form>
            </div>
          ) : (
            <div className="rounded-lg border border-light-secondary bg-light-surface-container-lowest p-6 sm:p-8">
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-light-secondary-container text-light-on-secondary-container">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                      task_alt
                    </span>
                  </div>
                  <div>
                    <h1 className="font-headline text-headline-md text-light-primary">
                      {UI_COPY.appointmentPage.confTitle[lang]}
                    </h1>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {UI_COPY.appointmentPage.confSub[lang]}
                    </p>
                  </div>
                </div>

                <div className="rounded-md bg-light-surface-container-low p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      {UI_COPY.appointmentPage.confService[lang]}
                    </p>
                    <p className="font-title text-title-md text-light-primary">
                      {getServiceLabel(confirmed.service)}
                    </p>
                  </div>
                  <div>
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      {UI_COPY.appointmentPage.confDate[lang]}
                    </p>
                    <p className="font-mono text-mono-sm text-light-primary tabular-nums" dir="ltr">
                      {confirmed.date}
                    </p>
                  </div>
                  <div>
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      {UI_COPY.appointmentPage.confPatient[lang]}
                    </p>
                    <p className="font-title text-title-md text-light-primary">
                      {confirmed.name}
                    </p>
                  </div>
                  <div>
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      {UI_COPY.appointmentPage.confPhone[lang]}
                    </p>
                    <p className="font-mono text-mono-sm text-light-primary tabular-nums" dir="ltr">
                      {confirmed.phone}
                    </p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      {UI_COPY.appointmentPage.confDoctor[lang]}
                    </p>
                    <p className="font-body text-body-md text-light-primary">
                      {getDoctorLabel(confirmed.doctor)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 rounded border border-light-outline-variant bg-light-surface px-5 py-3 font-label text-label-lg text-light-primary hover:bg-light-surface-container-low transition-colors"
                  >
                    {UI_COPY.appointmentPage.newRequestBtn[lang]}
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('home')}
                    className="inline-flex items-center gap-2 rounded bg-light-primary px-5 py-3 font-label text-label-lg text-light-on-primary hover:bg-light-primary-container transition-colors"
                  >
                    {UI_COPY.appointmentPage.backHomeBtn[lang]}
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Side Info Column */}
        <aside className="lg:col-span-5 flex flex-col gap-6">
          <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-4">
            <h2 className="font-headline text-headline-md text-light-primary">
              {UI_COPY.appointmentPage.sideTitle[lang]}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {UI_COPY.appointmentPage.sideBody[lang]}
            </p>
            <div className="flex flex-col gap-3 pt-2 border-t border-light-outline-variant">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-light-secondary shrink-0" aria-hidden="true">
                  call
                </span>
                <div>
                  <p className="font-title text-title-md text-light-primary">
                    {UI_COPY.appointmentPage.sidePhoneTitle[lang]}
                  </p>
                  <p className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" dir="ltr">
                    {CLINIC_CONTACT.phonePrimary}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-light-secondary shrink-0" aria-hidden="true">
                  chat
                </span>
                <div>
                  <p className="font-title text-title-md text-light-primary">
                    {UI_COPY.appointmentPage.sideWhatsappTitle[lang]}
                  </p>
                  <p className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" dir="ltr">
                    {CLINIC_CONTACT.phoneMobile}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-light-secondary shrink-0" aria-hidden="true">
                  location_on
                </span>
                <div>
                  <p className="font-title text-title-md text-light-primary">
                    {UI_COPY.appointmentPage.sideAddressTitle[lang]}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {CLINIC_CONTACT.address[lang]}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {recentRequests.length > 0 && (
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-title text-title-md text-light-primary">
                  {UI_COPY.appointmentPage.recentRequestsTitle[lang]}
                </h2>
                <button
                  type="button"
                  onClick={handleClearRecent}
                  className="font-label text-label-sm text-light-on-surface-variant hover:text-light-error transition-colors"
                >
                  {UI_COPY.appointmentPage.clearRecent[lang]}
                </button>
              </div>
              <div className="flex flex-col divide-y divide-light-outline-variant">
                {recentRequests.map((req) => (
                  <div key={req.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-label text-label-lg text-light-primary truncate">
                        {getServiceLabel(req.service)}
                      </p>
                      <p className="font-body text-body-md text-light-on-surface-variant truncate">
                        {req.name}
                      </p>
                    </div>
                    <span className="font-mono text-mono-sm text-light-secondary tabular-nums shrink-0" dir="ltr">
                      {req.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
