import { Link } from 'react-router-dom';
import { Clock, Cookie, Mail, MapPin, Phone, User } from 'lucide-react';
import { GRAPHIC_SERVICES, STUDIO_INFO } from '../data/siteData';
import { FormaLogo } from './StudioArtwork';

export default function Footer({ onOpenCookieSettings }) {
  return (
    <footer className="bg-[#0B1220] text-slate-300">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-block text-left" aria-label="FormaStudio Home">
              <FormaLogo dark />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              A dedicated graphic design studio crafting timeless brand identities,
              packaging, print collateral, and bold campaign visuals—exclusively
              graphic design, zero clutter.
            </p>
          </div>

          {/* Graphic Design Services */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Graphic Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {GRAPHIC_SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-left text-slate-400 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Links */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-400 transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-400 transition-colors hover:text-white">
                  Services & Work
                </Link>
              </li>
              <li>
                <Link to="/blogs" className="text-slate-400 transition-colors hover:text-white">
                  Design Journal
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Direct Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <User className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span className="font-medium text-slate-200">{STUDIO_INFO.owner}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="transition-colors hover:text-white"
                >
                  {STUDIO_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <a
                  href={`tel:${STUDIO_INFO.phoneHref}`}
                  className="transition-colors hover:text-white"
                >
                  {STUDIO_INFO.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span>{STUDIO_INFO.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span>{STUDIO_INFO.hours}</span>
              </li>
            </ul>

            <button
              type="button"
              onClick={onOpenCookieSettings}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-blue-400/60 hover:bg-white/10 hover:text-white"
            >
              <Cookie className="h-3.5 w-3.5 text-blue-400" />
              Cookie Preferences
            </button>
          </div>
        </div>

        {/* Bottom Legal Bar with real route links for Privacy Policy, Cookies, Terms & Conditions */}
        <div className="flex flex-col items-center justify-between gap-4 pt-7 text-sm sm:flex-row">
          <p className="text-slate-500">
            © {STUDIO_INFO.copyrightYear} {STUDIO_INFO.name}. All rights reserved.
          </p>

          <div
            aria-label="Legal links"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            <Link
              to="/privacy-policy"
              className="rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[13px] font-medium text-slate-300 transition-all hover:border-blue-400/60 hover:bg-blue-500/15 hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              to="/cookies-policy"
              className="rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[13px] font-medium text-slate-300 transition-all hover:border-blue-400/60 hover:bg-blue-500/15 hover:text-white"
            >
              Cookies
            </Link>
            <Link
              to="/terms-and-conditions"
              className="rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[13px] font-medium text-slate-300 transition-all hover:border-blue-400/60 hover:bg-blue-500/15 hover:text-white"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
