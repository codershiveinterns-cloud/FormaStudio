import { useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AFFILIATE_TOOLTIP_TEXT, NAV_ITEMS } from '../data/siteData';
import { FormaLogo } from './StudioArtwork';

export default function Navbar() {
  const [affiliateOpen, setAffiliateOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const tooltipId = useId();
  const affiliateWrapperRef = useRef(null);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setAffiliateOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 14);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setAffiliateOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const handleClickOutside = (e) => {
      if (
        affiliateWrapperRef.current &&
        !affiliateWrapperRef.current.contains(e.target)
      ) {
        setAffiliateOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handleClickOutside);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const openAffiliate = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setAffiliateOpen(true);
  };

  const scheduleCloseAffiliate = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setAffiliateOpen(false), 120);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/90 backdrop-blur-md shadow-[0_2px_18px_-12px_rgba(15,23,42,0.18)]'
          : 'bg-white/75 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Left Brand */}
        <Link
          to="/"
          className="rounded-xl text-left transition-opacity hover:opacity-90"
          aria-label="FormaStudio Home"
        >
          <FormaLogo />
        </Link>

        {/* Center Pill Navigation (real URL routes matching screenshot layout) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-slate-200/90 bg-white/95 px-2.5 py-1.5 shadow-[0_6px_26px_-14px_rgba(15,23,42,0.18)] lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            if (item.isAffiliate) {
              return (
                <div
                  key={item.id}
                  ref={affiliateWrapperRef}
                  className="relative"
                  onMouseEnter={openAffiliate}
                  onMouseLeave={scheduleCloseAffiliate}
                >
                  <button
                    type="button"
                    aria-describedby={tooltipId}
                    aria-expanded={affiliateOpen}
                    onFocus={openAffiliate}
                    onBlur={(e) => {
                      if (!affiliateWrapperRef.current?.contains(e.relatedTarget)) {
                        setAffiliateOpen(false);
                      }
                    }}
                    onClick={() => setAffiliateOpen((prev) => !prev)}
                    className={`cursor-pointer rounded-full border px-4 py-1.5 text-[14px] font-medium transition-all duration-150 ${
                      affiliateOpen
                        ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-xs'
                        : 'border-blue-200 bg-white text-blue-600 hover:border-blue-500 hover:bg-blue-50/70'
                    }`}
                  >
                    {item.label}
                  </button>

                  {/* Hover / Focus / Click Tooltip Card (exact text from screenshot) */}
                  <div
                    id={tooltipId}
                    role="tooltip"
                    className={`affiliate-tooltip absolute top-full left-1/2 z-50 w-[290px] -translate-x-1/2 pt-3 ${
                      affiliateOpen
                        ? 'pointer-events-auto visible translate-y-0 opacity-100'
                        : 'pointer-events-none invisible -translate-y-1 opacity-0'
                    }`}
                  >
                    <div className="relative rounded-2xl border border-slate-200/90 bg-white p-4 text-left shadow-[0_18px_40px_-14px_rgba(15,23,42,0.22)]">
                      <span
                        aria-hidden="true"
                        className="absolute -top-[7px] left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 rounded-tl-[2px] border-t border-l border-slate-200/90 bg-white"
                      />
                      <p className="relative text-[13px] leading-relaxed font-normal text-slate-600">
                        {AFFILIATE_TOOLTIP_TEXT}
                      </p>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <NavLink
                key={item.id}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `rounded-full px-4 py-1.5 text-[14px] font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-100/80 font-semibold text-blue-700'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-950'
                  }`
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden rounded-xl bg-blue-600 px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.65)] transition-all hover:bg-blue-700 hover:shadow-[0_10px_24px_-8px_rgba(29,78,216,0.75)] sm:inline-flex"
          >
            Start a Project
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 lg:hidden"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-5 pt-4 pb-6 shadow-lg lg:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.filter((item) => !item.isAffiliate).map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `w-full rounded-xl px-4 py-2.5 text-left text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 font-semibold text-blue-700'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {/* Bordered Affiliate Button with expandable exact disclosure on mobile */}
            <div className="mt-1">
              <button
                type="button"
                aria-expanded={affiliateOpen}
                onClick={() => setAffiliateOpen((prev) => !prev)}
                className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-blue-200 bg-blue-50/40 px-4 py-2.5 text-left text-[15px] font-medium text-blue-700"
              >
                <span>Affiliate</span>
                <span className="text-xs font-normal text-blue-500">
                  {affiliateOpen ? 'Hide note' : 'View note'}
                </span>
              </button>
              {affiliateOpen && (
                <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-[13px] leading-relaxed text-slate-600">
                  {AFFILIATE_TOOLTIP_TEXT}
                </div>
              )}
            </div>

            <Link
              to="/contact"
              className="mt-3 block w-full rounded-xl bg-blue-600 px-5 py-3 text-center text-[15px] font-semibold text-white shadow-sm hover:bg-blue-700"
            >
              Start a Project
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
