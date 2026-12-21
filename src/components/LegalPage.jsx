import { Link } from 'react-router-dom';
import { ArrowLeft, Cookie, FileText, Shield, SlidersHorizontal } from 'lucide-react';
import { LEGAL_PAGES, STUDIO_INFO } from '../data/siteData';
import DirectContactStrip from './DirectContactStrip';

const PAGE_ICONS = {
  privacy: Shield,
  cookies: Cookie,
  terms: FileText,
};

export default function LegalPage({
  pageKey,
  cookieConsent,
  onOpenCookieSettings,
}) {
  const page = LEGAL_PAGES[pageKey] || LEGAL_PAGES.privacy;
  const Icon = PAGE_ICONS[page.id] || Shield;

  const consentSummary = cookieConsent
    ? cookieConsent.analytics && cookieConsent.marketing
      ? 'All cookies accepted'
      : !cookieConsent.analytics && !cookieConsent.marketing
      ? 'Essential cookies only'
      : 'Custom preferences saved'
    : 'Not configured yet';

  return (
    <main className="min-h-[75vh] bg-gradient-to-b from-slate-50 via-white to-white pt-12 sm:pt-16">
      <div className="mx-auto max-w-4xl px-5 pb-16 sm:px-8">
        {/* Back button + Legal Route Switcher */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            to="/"
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-[14px] font-semibold text-slate-700 shadow-xs transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <nav
            aria-label="Legal documents"
            className="inline-flex flex-wrap items-center gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-xs"
          >
            {Object.values(LEGAL_PAGES).map((item) => {
              const active = item.id === page.id;
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${
                    active
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                  }`}
                >
                  {item.shortLabel}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Document Card */}
        <article className="mt-8 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_20px_50px_-30px_rgba(15,23,42,0.18)]">
          <div className="border-b border-slate-100 bg-slate-50/70 px-6 py-8 sm:px-10 sm:py-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700">
              <Icon className="h-3.5 w-3.5" />
              Legal Documentation
            </div>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              {page.title}
            </h1>
            <p className="mt-2 text-sm font-medium text-slate-500">
              Last updated: {page.lastUpdated} · {STUDIO_INFO.owner} · {STUDIO_INFO.name}
            </p>
            <p className="mt-5 max-w-3xl text-[15.5px] leading-relaxed text-slate-600">
              {page.intro}
            </p>

            {/* Interactive Cookie Control panel when on Cookies Policy */}
            {page.id === 'cookies' && (
              <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-blue-200/80 bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
                    Your Current Status
                  </p>
                  <p className="mt-0.5 text-[15px] font-bold text-slate-900">
                    {consentSummary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenCookieSettings}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Manage Cookie Preferences
                </button>
              </div>
            )}
          </div>

          <div className="space-y-8 px-6 py-8 sm:px-10 sm:py-10">
            {page.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-xl font-bold tracking-tight text-slate-950">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3">
                  {section.body.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-[15px] leading-[1.75] text-slate-600"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="border-t border-slate-100 bg-slate-50/70 px-6 py-6 sm:px-10">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate-600">
                Need clarification on this document? Reach us at{' '}
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="font-semibold text-blue-600 hover:underline"
                >
                  {STUDIO_INFO.email}
                </a>
                .
              </p>
              <Link to="/" className="text-sm font-semibold text-slate-900 hover:text-blue-600">
                Return to studio →
              </Link>
            </div>
          </div>
        </article>
      </div>

      {/* Direct Contact details shown on every legal page */}
      <DirectContactStrip />
    </main>
  );
}
