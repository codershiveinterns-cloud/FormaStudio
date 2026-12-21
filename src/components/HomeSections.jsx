import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Layers,
  LayoutGrid,
  Mail,
  MapPin,
  Megaphone,
  Palette,
  Package,
  PenTool,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react';
import {
  BLOG_POSTS,
  GRAPHIC_SERVICES,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  PRICING_PACKAGES,
  PROCESS_STEPS,
  STUDIO_INFO,
} from '../data/siteData';
import { MediaCover } from './DetailPages';
import FaqAccordion from './FaqAccordion';

const SERVICE_ICONS = {
  Palette,
  Package,
  BookOpen,
  LayoutGrid,
  Megaphone,
  PenTool,
};

export function PageHeader({ eyebrow, title, description }) {
  return (
    <section className="hero-backdrop border-b border-slate-200/80 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/90 px-3.5 py-1.5 text-[11.5px] font-bold tracking-[0.12em] text-blue-700 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
          {eyebrow}
        </span>
        <h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-[16.5px] leading-relaxed text-slate-600">
          {description}
        </p>
      </div>
    </section>
  );
}

export function HeroSection() {
  return (
    <section
      id="home"
      className="hero-backdrop relative overflow-hidden pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/90 px-3.5 py-1.5 text-[11.5px] font-bold tracking-[0.12em] text-blue-700 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
            Bespoke Graphic Design Studio
          </div>

          <h1 className="mt-5 font-display text-[40px] leading-[1.08] font-extrabold tracking-tight text-slate-950 sm:text-[52px] lg:text-[54px]">
            Visual Identities People{' '}
            <span className="text-blue-600">Remember.</span>
          </h1>

          <p className="mt-5 max-w-xl text-[17px] leading-[1.68] text-slate-600">
            We craft timeless logos, striking packaging, print collateral, and
            bold social campaign graphics for ambitious brands—dedicated
            exclusively to graphic design.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(37,99,235,0.7)] transition-all hover:bg-blue-700"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-[15px] font-semibold text-slate-800 shadow-xs transition-all hover:border-slate-300 hover:bg-slate-50"
            >
              Explore Services
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13.5px] font-medium text-slate-600">
            {[
              'Original vector artwork',
              'Print-ready CMYK & RGB files',
              'Full commercial rights',
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-[28px] border border-slate-200/80 bg-slate-100 shadow-[0_28px_70px_-28px_rgba(15,23,42,0.3)]">
            <img
              src="/images/hero-studio.jpg"
              alt="FormaStudio graphic design desk with geometric vector logo grids and Pantone swatch deck"
              className="aspect-[4/3] w-full object-cover"
            />

            <Link
              to="/services"
              className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/95 px-4 py-2 text-[13px] font-semibold text-slate-900 shadow-md backdrop-blur transition-transform hover:-translate-y-0.5"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-slate-800" />
              Crafted with precision
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" />
            </Link>

            <div className="absolute right-4 bottom-4 left-4 rounded-2xl border border-white/15 bg-[#123082]/88 p-5 text-white shadow-xl backdrop-blur-md sm:right-6 sm:bottom-6 sm:left-6 sm:p-6">
              <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-blue-100 uppercase">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Forma Studio
              </div>
              <p className="mt-2 font-display text-[22px] leading-snug font-bold tracking-tight sm:text-[26px]">
                Bold graphic design, built to stand out.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] font-medium text-blue-100">
                <span className="inline-flex items-center gap-1.5">
                  <Palette className="h-3.5 w-3.5 text-blue-200" />
                  Brand Identity
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Package className="h-3.5 w-3.5 text-blue-200" />
                  Packaging & Print
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-blue-200" />
                  Social Creatives
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection({ showHeader = true, limit }) {
  const list = limit ? GRAPHIC_SERVICES.slice(0, limit) : GRAPHIC_SERVICES;

  return (
    <section id="services" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {showHeader && (
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3.5 py-1 text-xs font-bold tracking-[0.12em] text-blue-700 uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Pure Graphic Design
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Graphic Design Services Only
            </h2>
            <p className="mt-3.5 text-[16px] leading-relaxed text-slate-600">
              No distractions, no bloated retainers—just focused visual craft across
              branding, packaging, print, posters, social creatives, and custom art.
            </p>
          </div>
        )}

        <div className={`${showHeader ? 'mt-12' : ''} grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3`}>
          {list.map((service) => {
            const Icon = SERVICE_ICONS[service.icon] || Palette;
            return (
              <article
                key={service.id}
                className="group flex h-full flex-col rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_6px_28px_-20px_rgba(15,23,42,0.18)] transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_20px_42px_-24px_rgba(29,78,216,0.28)] sm:p-7"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 ring-1 ring-blue-100 transition-colors group-hover:bg-blue-600 group-hover:text-white group-hover:ring-blue-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-600">
                    {service.tag}
                  </span>
                </div>

                <Link to={`/services/${service.slug}`}>
                  <h3 className="mt-5 font-display text-[20px] font-bold tracking-tight text-slate-950 transition-colors group-hover:text-blue-700">
                    {service.title}
                  </h3>
                </Link>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-slate-600">
                  {service.description}
                </p>
                <p className="mt-3 text-xs font-medium text-slate-500">
                  Best for: <span className="font-semibold text-slate-700">{service.idealFor}</span>
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5 text-[13.5px] text-slate-700">
                  {service.deliverables.slice(0, 4).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    {service.turnaround}
                  </span>
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-blue-600 transition-colors hover:text-blue-700"
                  >
                    View details
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function PortfolioSection({ limit }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const baseList =
    selectedCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);
  const filteredItems = limit ? baseList.slice(0, limit) : baseList;

  return (
    <section
      id="work"
      className="border-y border-slate-200/70 bg-slate-50/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold tracking-[0.12em] text-blue-700 uppercase">
              Selected Portfolio
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Recent Graphic Design Work
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-600">
              Click any project to open its full case study page with challenge, approach, deliverables, print specs, and palette.
            </p>
          </div>

          {!limit && (
            <div
              role="group"
              aria-label="Filter portfolio by category"
              className="flex flex-wrap gap-2"
            >
              {PORTFOLIO_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`cursor-pointer rounded-full px-4 py-2 text-[13.5px] font-semibold transition-all ${
                      active
                        ? 'bg-slate-950 text-white shadow-xs'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-950'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <Link
              key={item.id}
              to={`/work/${item.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white text-left shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_20px_42px_-24px_rgba(15,23,42,0.28)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <MediaCover
                  item={item}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3.5 left-3.5 rounded-full bg-white/95 px-3 py-1 text-[11.5px] font-semibold text-slate-800 shadow-xs backdrop-blur">
                  {item.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-[19px] font-bold tracking-tight text-slate-950 group-hover:text-blue-700">
                    {item.title}
                  </h3>
                  <ArrowUpRight className="h-4.5 w-4.5 shrink-0 text-slate-400 transition-colors group-hover:text-blue-600" />
                </div>
                <p className="mt-1 text-xs font-semibold text-slate-500">
                  {item.client} · {item.year}
                </p>
                <p className="mt-2.5 line-clamp-2 text-[14px] leading-relaxed text-slate-600">
                  {item.summary}
                </p>
                <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-semibold text-blue-600">
                  Read full case study
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {limit && (
          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-xs hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
              View Full Portfolio & Packages
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export function StudioHighlightsSection() {
  const highlights = [
    {
      icon: PenTool,
      title: '100% Original Vector Artwork',
      description:
        'Every brand mark, illustration, and packaging label is carefully constructed from scratch—no generic templates or watermarked clip art.',
    },
    {
      icon: Layers,
      title: 'Press-Ready & Digital Masters',
      description:
        'Files are delivered in neatly organized CMYK print PDFs (with 3 mm bleed and outlined fonts) alongside crisp RGB/SVG digital assets.',
    },
    {
      icon: ShieldCheck,
      title: 'Transparent Rights & Process',
      description:
        'Clear creative milestones, structured feedback rounds, and complete commercial usage rights transferred upon final invoice settlement.',
    },
  ];

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold tracking-[0.12em] text-blue-700 uppercase">
              Why FormaStudio
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Pure graphic design crafted for real-world printing & screens.
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">
              Strong visual identity builds immediate credibility—whether a customer holds your embossed box in their hands or scrolls past your ad on a phone.
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-900 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
              Read more about our studio
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:col-span-7">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-3xl border border-slate-200/90 bg-slate-50/70 p-6"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-xs">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-950">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * AboutSection — NO duplicate contact info here (only the single DirectContactStrip at the bottom of /about!).
 */
export function AboutSection() {
  const principles = [
    {
      title: 'Original Craft, Zero Templates',
      description:
        'Every logo mark, layout grid, label, and social template is drawn from scratch to fit your brand voice—never recycled from generic stock packs.',
    },
    {
      title: 'Print-Tested & Press-Ready',
      description:
        'We prepare files with proper 3 mm bleeds, outlined typography, 300 DPI imagery, and accurate CMYK / Pantone specs so your printer nails every run.',
    },
    {
      title: 'Direct Designer Collaboration',
      description:
        'No confusing layers or account managers. You communicate directly with the graphic designer shaping your visual identity from sketch to final export.',
    },
  ];

  const craftTools = [
    'Adobe Illustrator (Vector)',
    'Adobe InDesign (Editorial & Print)',
    'Adobe Photoshop (Mockups & Retouch)',
    'Pantone & CMYK Calibration',
    'Custom Packaging Dielines',
    'Typography & Grid Systems',
    'Social Media Brand Kits',
    'Print Pre-Press Quality Check',
  ];

  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl space-y-20 px-5 sm:px-8">
        {/* Story + Studio Commitment + 4-Step Workflow */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold tracking-[0.12em] text-blue-700 uppercase">
              About FormaStudio
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Crafted by designers obsessed with type, grid & print.
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">
              While agencies spread themselves thin across unrelated tech stacks,
              we keep our entire focus on pure graphic design. Every logo, label,
              flyer, and social graphic is thoughtfully drawn, optically balanced,
              and delivered press-ready.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              Whether you are launching your very first product box, refreshing an
              established brand mark, or scaling monthly campaign visuals, we bring
              clarity, visual discipline, and reliable turnaround to every brief.
            </p>

            {/* Studio Commitment (no duplicate contact info, no dummy numbers) */}
            <div className="mt-8 rounded-3xl border border-blue-100 bg-blue-50/50 p-6">
              <p className="text-xs font-bold tracking-[0.12em] text-blue-700 uppercase">
                Our Graphic Design Promise
              </p>
              <ul className="mt-4 space-y-3 text-[14.5px] text-slate-700">
                {[
                  '100% dedicated to graphic design—no distracted outsourcing',
                  'Structured revision rounds before any file hits the press',
                  'Clean editable masters & full commercial rights included',
                  'Clear written quotes and realistic turnaround schedules',
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-5">
              <p className="text-xs font-bold tracking-[0.12em] text-blue-700 uppercase">
                How We Work
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-950">
                A clear 4-step graphic design process
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs transition-colors hover:border-blue-200"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 font-display text-xs font-bold text-white">
                    {item.step}
                  </span>
                  <h4 className="mt-4 font-display text-lg font-bold text-slate-950">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-[14px] leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Studio Principles */}
        <div className="border-t border-slate-200/80 pt-16">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-[0.12em] text-blue-700 uppercase">
              Why Brands Choose Us
            </span>
            <h3 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950">
              Design standards that hold up on screen and on press
            </h3>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {principles.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-slate-200/90 bg-slate-50/70 p-7"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h4 className="mt-5 font-display text-[19px] font-bold text-slate-950">
                  {item.title}
                </h4>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Craft Tools & Visual Studio Snapshot */}
        <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-slate-200/90 bg-slate-50/60 p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <img
                src="/images/work-branding.jpg"
                alt="Minimalist embossed brand identity stationery suite designed by FormaStudio"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="text-xs font-bold tracking-[0.12em] text-blue-700 uppercase">
              Tools & Production Standards
            </span>
            <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Industry-standard graphic design workflows
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              Every deliverable is crafted in professional vector and print software
              so printers, sign-makers, and internal teams can use your assets with
              zero guesswork.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {craftTools.map((tool) => (
                <span
                  key={tool}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-[13px] font-semibold text-slate-800 shadow-xs"
                >
                  <Check className="h-3.5 w-3.5 text-blue-600" />
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Q&A Dropdown Accordion */}
        <div className="border-t border-slate-200/80 pt-16">
          <FaqAccordion />
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ limit = 4 }) {
  return (
    <section className="border-t border-slate-200/70 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <FaqAccordion limit={limit} />
        <div className="mt-8">
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            View all FAQs & studio process
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function PricingSection() {
  const navigate = useNavigate();

  return (
    <section
      id="pricing"
      className="border-t border-slate-200/70 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-[0.12em] text-blue-700 uppercase">
            Transparent Pricing
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Graphic Design Packages
          </h2>
          <p className="mt-3 text-[15.5px] text-slate-600">
            Clear deliverables, realistic timelines, and complete ownership of
            your final approved artwork.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING_PACKAGES.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative flex flex-col rounded-3xl p-7 transition-all ${
                pkg.highlighted
                  ? 'border-2 border-blue-600 bg-white shadow-[0_24px_56px_-28px_rgba(37,99,235,0.45)]'
                  : 'border border-slate-200/90 bg-white shadow-xs'
              }`}
            >
              {pkg.highlighted && (
                <span className="absolute -top-3.5 left-7 rounded-full bg-blue-600 px-3.5 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
                  Most Chosen
                </span>
              )}

              <h3 className="font-display text-xl font-bold text-slate-950">
                {pkg.name}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-slate-600">
                {pkg.description}
              </p>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-extrabold tracking-tight text-slate-950">
                  {pkg.price}
                </span>
                <span className="text-sm font-medium text-slate-500">
                  {pkg.period}
                </span>
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-6 text-[14px] text-slate-700">
                {pkg.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() =>
                  navigate(`/contact?service=${encodeURIComponent(`${pkg.name} Package`)}`)
                }
                className={`mt-8 w-full cursor-pointer rounded-xl px-5 py-3 text-[14.5px] font-semibold transition-colors ${
                  pkg.highlighted
                    ? 'bg-blue-600 text-white shadow-sm hover:bg-blue-700'
                    : 'border border-slate-200 bg-slate-50 text-slate-900 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700'
                }`}
              >
                Choose {pkg.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BlogsSection({ showHeader = true, limit }) {
  const posts = limit ? BLOG_POSTS.slice(0, limit) : BLOG_POSTS;

  return (
    <section
      id="blogs"
      className="border-t border-slate-200/70 bg-slate-50/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {showHeader && (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-bold tracking-[0.12em] text-blue-700 uppercase">
                Design Journal
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                Insights on Branding & Print
              </h2>
            </div>
            <Link
              to="/blogs"
              className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Read all {BLOG_POSTS.length} articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}

        <div className={`${showHeader ? 'mt-10' : ''} grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3`}>
          {posts.map((post) => (
            <Link
              key={post.id}
              to={`/blogs/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_20px_42px_-24px_rgba(15,23,42,0.25)]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <MediaCover
                  item={post}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-blue-600">
                  <span>{post.category}</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-slate-500">{post.readTime}</span>
                </div>
                <h3 className="mt-2.5 font-display text-[19px] leading-snug font-bold text-slate-950 transition-colors group-hover:text-blue-700">
                  {post.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600">
                  {post.excerpt}
                </p>
                <div className="mt-auto flex items-center justify-between pt-5 text-xs font-semibold text-slate-500">
                  <span>{post.date}</span>
                  <span className="inline-flex items-center gap-1 text-blue-600">
                    Read full article
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection({ preselectedService }) {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    service: preselectedService || GRAPHIC_SERVICES[0].title,
    budget: '$500 – $1,200',
    brief: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormState((prev) => ({ ...prev, service: preselectedService }));
      setSubmitted(false);
    }
  }, [preselectedService]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="studio-dot-grid bg-slate-50/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold tracking-[0.12em] text-blue-700 uppercase">
              Direct Contact
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Let’s design something unforgettable.
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">
              Tell us about your logo, packaging, print campaign, or social media
              design brief. We reply within one business day with a clear quote
              and turnaround schedule.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  icon: User,
                  label: 'Name',
                  value: STUDIO_INFO.owner,
                },
                {
                  icon: Mail,
                  label: 'Email',
                  value: STUDIO_INFO.email,
                  href: `mailto:${STUDIO_INFO.email}`,
                },
                {
                  icon: Phone,
                  label: 'Phone / WhatsApp',
                  value: STUDIO_INFO.phone,
                  href: `tel:${STUDIO_INFO.phoneHref}`,
                },
                {
                  icon: MapPin,
                  label: 'Studio Location',
                  value: STUDIO_INFO.location,
                },
                {
                  icon: Clock,
                  label: 'Working Hours',
                  value: STUDIO_INFO.hours,
                },
              ].map((entry) => {
                const EntryIcon = entry.icon;
                return (
                  <div
                    key={entry.label}
                    className="flex items-start gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <EntryIcon className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500">
                        {entry.label}
                      </p>
                      {entry.href ? (
                        <a
                          href={entry.href}
                          className="text-[14.5px] font-semibold text-slate-900 hover:text-blue-600"
                        >
                          {entry.value}
                        </a>
                      ) : (
                        <p className="text-[14.5px] font-semibold text-slate-900">
                          {entry.value}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_22px_54px_-30px_rgba(15,23,42,0.22)] sm:p-9">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-slate-950">
                    Brief received!
                  </h3>
                  <p className="mx-auto mt-2.5 max-w-md text-[15px] text-slate-600">
                    Thanks, <span className="font-semibold text-slate-900">{formState.name}</span>. Our lead designer will review your{' '}
                    <span className="font-semibold text-slate-900">{formState.service}</span>{' '}
                    request and reply to <span className="font-semibold text-slate-900">{formState.email}</span> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({
                        name: '',
                        email: '',
                        service: GRAPHIC_SERVICES[0].title,
                        budget: '$500 – $1,200',
                        brief: '',
                      });
                    }}
                    className="mt-7 cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
                  >
                    Send another brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[13.5px] font-semibold text-slate-800"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState({ ...formState, name: e.target.value })
                        }
                        placeholder="e.g. Rani Kumari"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-[14.5px] text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[13.5px] font-semibold text-slate-800"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                        placeholder="you@brand.com"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-[14.5px] text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-[13.5px] font-semibold text-slate-800"
                      >
                        Graphic Design Service
                      </label>
                      <select
                        id="contact-service"
                        value={formState.service}
                        onChange={(e) =>
                          setFormState({ ...formState, service: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-[14.5px] text-slate-900 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:outline-none"
                      >
                        {GRAPHIC_SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.title}>
                            {svc.title}
                          </option>
                        ))}
                        {PRICING_PACKAGES.map((pkg) => (
                          <option key={pkg.name} value={`${pkg.name} Package`}>
                            {pkg.name} Package ({pkg.price})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="contact-budget"
                        className="block text-[13.5px] font-semibold text-slate-800"
                      >
                        Estimated Budget
                      </label>
                      <select
                        id="contact-budget"
                        value={formState.budget}
                        onChange={(e) =>
                          setFormState({ ...formState, budget: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-[14.5px] text-slate-900 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:outline-none"
                      >
                        <option value="Under $500">Under $500</option>
                        <option value="$500 – $1,200">$500 – $1,200</option>
                        <option value="$1,200 – $2,500">$1,200 – $2,500</option>
                        <option value="$2,500+">$2,500+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-brief"
                      className="block text-[13.5px] font-semibold text-slate-800"
                    >
                      Project Brief
                    </label>
                    <textarea
                      id="contact-brief"
                      rows={4}
                      required
                      value={formState.brief}
                      onChange={(e) =>
                        setFormState({ ...formState, brief: e.target.value })
                      }
                      placeholder="Share your brand name, deliverables needed (logo, packaging, flyers, social posts), target deadline, or style references..."
                      className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-[14.5px] text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_12px_26px_-10px_rgba(37,99,235,0.65)] transition-all hover:bg-blue-700"
                  >
                    Send Graphic Design Brief
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
