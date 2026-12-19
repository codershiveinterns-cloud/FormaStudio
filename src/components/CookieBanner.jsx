import { useEffect, useState } from 'react';
import { Cookie, ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import StudioDialog from './StudioDialog';

export function CookieBanner({
  visible,
  onAcceptAll,
  onRejectOptional,
  onOpenCustomize,
  onOpenCookiesPolicy,
  onDismiss,
}) {
  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie consent notice"
      role="region"
      className="cookie-banner-enter fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-4xl rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-[0_24px_60px_-16px_rgba(15,23,42,0.28)] backdrop-blur-md sm:right-6 sm:bottom-6 sm:left-6 sm:p-6"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
            <Cookie className="h-5 w-5" />
          </div>
          <div className="min-w-0 pr-6 lg:pr-0">
            <h3 className="font-display text-[16px] font-bold text-slate-950">
              We use cookies to improve your experience
            </h3>
            <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">
              We use essential cookies to keep FormaStudio running smoothly, plus
              optional analytics and affiliate-attribution cookies. Read our{' '}
              <button
                type="button"
                onClick={onOpenCookiesPolicy}
                className="cursor-pointer font-semibold text-blue-600 underline decoration-blue-200 underline-offset-2 transition-colors hover:text-blue-700 hover:decoration-blue-600"
              >
                Cookies Policy
              </button>{' '}
              for full details.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
          <button
            type="button"
            onClick={onOpenCustomize}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[13.5px] font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Customize
          </button>
          <button
            type="button"
            onClick={onRejectOptional}
            className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-[13.5px] font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={onAcceptAll}
            className="cursor-pointer rounded-xl bg-blue-600 px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
          >
            Accept All
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={onDismiss}
        aria-label="Close cookie popup"
        className="absolute top-3.5 right-3.5 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
      >
        <X className="h-4 w-4" />
      </button>
    </aside>
  );
}

function ToggleSwitch({ checked, disabled = false, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border-2 border-transparent transition-colors ${
        disabled
          ? 'cursor-not-allowed bg-blue-600/80'
          : checked
          ? 'cursor-pointer bg-blue-600'
          : 'cursor-pointer bg-slate-200 hover:bg-slate-300'
      }`}
    >
      <span
        className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-xs transition-transform ${
          checked ? 'translate-x-5' : 'translate-x-0.5'
        }`}
      />
    </button>
  );
}

export function CookiePreferencesModal({
  open,
  onClose,
  initialPreferences,
  onSavePreferences,
  onAcceptAll,
  onRejectOptional,
  onOpenCookiesPolicy,
}) {
  const [analytics, setAnalytics] = useState(Boolean(initialPreferences?.analytics));
  const [marketing, setMarketing] = useState(Boolean(initialPreferences?.marketing));

  useEffect(() => {
    if (open) {
      setAnalytics(Boolean(initialPreferences?.analytics));
      setMarketing(Boolean(initialPreferences?.marketing));
    }
  }, [open, initialPreferences]);

  return (
    <StudioDialog
      open={open}
      onClose={onClose}
      subtitle="Privacy Controls"
      title="Cookie Preferences"
      maxWidthClass="max-w-xl"
    >
      <p className="text-[14px] leading-relaxed text-slate-600">
        Choose which cookies you want to allow on FormaStudio. You can change your
        selection at any time from the footer. Review full explanations in our{' '}
        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenCookiesPolicy();
          }}
          className="cursor-pointer font-semibold text-blue-600 underline decoration-blue-200 underline-offset-2 hover:text-blue-700"
        >
          Cookies Policy
        </button>
        .
      </p>

      <div className="mt-5 space-y-3.5">
        <div className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <h3 className="text-[14.5px] font-semibold text-slate-900">
                Strictly Necessary Cookies
              </h3>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200/80">
                Always Active
              </span>
            </div>
            <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
              Required for core navigation, security, and remembering your cookie
              consent selection.
            </p>
          </div>
          <ToggleSwitch
            checked={true}
            disabled
            onChange={() => {}}
            label="Strictly necessary cookies (always active)"
          />
        </div>

        <div className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4">
          <div>
            <h3 className="text-[14.5px] font-semibold text-slate-900">
              Analytics & Performance Cookies
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
              Helps us understand which graphic design services and portfolio pieces
              visitors explore most so we can improve our studio site.
            </p>
          </div>
          <ToggleSwitch
            checked={analytics}
            onChange={setAnalytics}
            label="Toggle analytics cookies"
          />
        </div>

        <div className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4">
          <div>
            <h3 className="text-[14.5px] font-semibold text-slate-900">
              Marketing & Affiliate Attribution
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
              Allows third-party design tool and print partner affiliate links to
              credit referrals accurately at zero extra cost to you.
            </p>
          </div>
          <ToggleSwitch
            checked={marketing}
            onChange={setMarketing}
            label="Toggle marketing and affiliate cookies"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5 border-t border-slate-100 pt-5">
        <button
          type="button"
          onClick={onRejectOptional}
          className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[13.5px] font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() =>
            onSavePreferences({
              necessary: true,
              analytics,
              marketing,
            })
          }
          className="cursor-pointer rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-[13.5px] font-semibold text-blue-700 transition-colors hover:bg-blue-100"
        >
          Save Preferences
        </button>
        <button
          type="button"
          onClick={onAcceptAll}
          className="cursor-pointer rounded-xl bg-blue-600 px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
        >
          Accept All
        </button>
      </div>
    </StudioDialog>
  );
}
