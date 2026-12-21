import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Mail, MapPin, Phone, User } from 'lucide-react';
import { STUDIO_INFO } from '../data/siteData';

export default function DirectContactStrip({ showCta = true, compact = false }) {
  return (
    <section
      aria-label="Direct contact details"
      className={compact ? '' : 'border-t border-slate-200/80 bg-slate-50/80 py-14 sm:py-16'}
    >
      <div className={compact ? '' : 'mx-auto max-w-7xl px-5 sm:px-8'}>
        <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_46px_-28px_rgba(15,23,42,0.18)] sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-blue-700 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                Direct Contact
              </span>
              <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-slate-950">
                Talk directly with our design studio
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Contact <span className="font-semibold text-slate-900">{STUDIO_INFO.owner}</span> by email or phone for logos, packaging, print layouts, or social media graphics.
              </p>
            </div>

            {showCta && (
              <Link
                to="/contact"
                className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            <div className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-xs ring-1 ring-slate-200/80">
                <User className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11.5px] font-semibold text-slate-500">Name</p>
                <p className="mt-0.5 text-[13.5px] font-semibold text-slate-900">
                  {STUDIO_INFO.owner}
                </p>
              </div>
            </div>
            <a
              href={`mailto:${STUDIO_INFO.email}`}
              className="group flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition-colors hover:border-blue-200 hover:bg-blue-50/40"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-xs ring-1 ring-slate-200/80 group-hover:ring-blue-200">
                <Mail className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11.5px] font-semibold text-slate-500">Email</p>
                <p className="mt-0.5 truncate text-[13.5px] font-semibold text-slate-900 group-hover:text-blue-700">
                  {STUDIO_INFO.email}
                </p>
              </div>
            </a>

            <a
              href={`tel:${STUDIO_INFO.phoneHref}`}
              className="group flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition-colors hover:border-blue-200 hover:bg-blue-50/40"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-xs ring-1 ring-slate-200/80 group-hover:ring-blue-200">
                <Phone className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11.5px] font-semibold text-slate-500">Phone / WhatsApp</p>
                <p className="mt-0.5 text-[13.5px] font-semibold text-slate-900 group-hover:text-blue-700">
                  {STUDIO_INFO.phone}
                </p>
              </div>
            </a>

            <div className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-xs ring-1 ring-slate-200/80">
                <MapPin className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11.5px] font-semibold text-slate-500">Studio Location</p>
                <p className="mt-0.5 text-[13.5px] font-semibold text-slate-900">
                  {STUDIO_INFO.location}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-xs ring-1 ring-slate-200/80">
                <Clock className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11.5px] font-semibold text-slate-500">Working Hours</p>
                <p className="mt-0.5 text-[13.5px] font-semibold text-slate-900">
                  {STUDIO_INFO.hours}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
