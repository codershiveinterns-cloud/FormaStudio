import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Layers,
  User,
} from 'lucide-react';
import {
  BLOG_POSTS,
  GRAPHIC_SERVICES,
  PORTFOLIO_ITEMS,
} from '../data/siteData';
import { PackagingMockupArt, PosterTrioArt } from './StudioArtwork';
import DirectContactStrip from './DirectContactStrip';

export function MediaCover({ item, className = 'h-full w-full object-cover' }) {
  if (item.customArt === 'packaging') return <PackagingMockupArt />;
  if (item.customArt === 'posters') return <PosterTrioArt />;
  const src = item.image || item.coverImage;
  return (
    <img
      src={src}
      alt={item.title}
      className={className}
    />
  );
}

export function ServiceDetailPage() {
  const { slug } = useParams();
  const service = GRAPHIC_SERVICES.find((s) => s.slug === slug);

  if (!service) return <Navigate to="/services" replace />;

  const relatedServices = GRAPHIC_SERVICES.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <main className="flex-1 bg-white">
      <section className="hero-backdrop border-b border-slate-200/80 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-[14px] font-semibold text-slate-700 shadow-xs transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950"
          >
            <ArrowLeft className="h-4 w-4" />
            All Graphic Services
          </Link>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold tracking-wider text-blue-700 uppercase">
                  {service.tag}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
                  <Clock className="h-3.5 w-3.5 text-blue-600" />
                  {service.turnaround}
                </span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-4 text-[16.5px] leading-relaxed text-slate-600">
                {service.longDescription}
              </p>

              <p className="mt-4 text-sm font-medium text-slate-500">
                Ideal for:{' '}
                <span className="font-semibold text-slate-800">{service.idealFor}</span>
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
                >
                  Book This Service
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/services#work"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-[15px] font-semibold text-slate-800 hover:bg-slate-50"
                >
                  View Portfolio
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.28)]">
                <div className="aspect-[4/3] w-full">
                  <MediaCover item={service} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/70 p-7 lg:col-span-7">
              <h2 className="font-display text-2xl font-bold text-slate-950">
                What’s Included in Deliverables
              </h2>
              <ul className="mt-5 space-y-3.5">
                {service.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-[15px] text-slate-700">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-xs">
                <h2 className="flex items-center gap-2 font-display text-xl font-bold text-slate-950">
                  <Layers className="h-5 w-5 text-blue-600" />
                  Production Specs
                </h2>
                <ul className="mt-4 space-y-2.5 text-[14.5px] text-slate-600">
                  {service.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-blue-100 bg-blue-50/50 p-7">
                <h2 className="font-display text-xl font-bold text-slate-950">
                  Step-by-Step Workflow
                </h2>
                <ol className="mt-4 space-y-3 text-[14px] text-slate-700">
                  {service.steps.map((step, idx) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-xs font-bold text-white">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          <div className="mt-16 border-t border-slate-200/80 pt-14">
            <h2 className="font-display text-2xl font-bold text-slate-950">
              Explore Other Graphic Design Services
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/services/${rel.slug}`}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-200"
                >
                  <p className="text-xs font-semibold text-blue-600">{rel.tag}</p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-slate-950 group-hover:text-blue-700">
                    {rel.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                    {rel.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                    View details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <DirectContactStrip />
    </main>
  );
}

export function PortfolioDetailPage() {
  const { slug } = useParams();
  const project = PORTFOLIO_ITEMS.find((p) => p.slug === slug);

  if (!project) return <Navigate to="/services" replace />;

  const relatedProjects = PORTFOLIO_ITEMS.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <main className="flex-1 bg-white">
      <section className="hero-backdrop border-b border-slate-200/80 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-[14px] font-semibold text-slate-700 shadow-xs transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>

          <div className="mt-7 flex flex-wrap items-center gap-2.5 text-xs font-semibold">
            <span className="rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-blue-700 uppercase">
              {project.category}
            </span>
            <span className="rounded-full bg-white px-3.5 py-1 text-slate-600 ring-1 ring-slate-200">
              Client: {project.client}
            </span>
            <span className="rounded-full bg-white px-3.5 py-1 text-slate-600 ring-1 ring-slate-200">
              Year: {project.year}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-slate-600">
            {project.summary}
          </p>

          <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-[0_28px_65px_-28px_rgba(15,23,42,0.3)]">
            <div className="aspect-[16/10] w-full">
              <MediaCover item={project} />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-950">
                  The Design Challenge
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.8] text-slate-600">
                  {project.challenge}
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-slate-950">
                  Creative Direction & Approach
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.8] text-slate-600">
                  {project.approach}
                </p>
              </div>

              <div className="rounded-3xl border border-slate-200/90 bg-slate-50/70 p-7">
                <h2 className="font-display text-xl font-bold text-slate-950">
                  Deliverables Produced
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {project.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-[15px] text-slate-700">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-blue-600" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs">
                <h3 className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                  Technical Specifications
                </h3>
                <ul className="mt-4 space-y-2.5 text-[14.5px] text-slate-700">
                  {project.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="mt-6 text-xs font-bold tracking-wider text-slate-400 uppercase">
                  Color Palette Used
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {project.colorPalette.map((hex) => (
                    <div
                      key={hex}
                      className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-2"
                    >
                      <span
                        className="h-7 w-7 shrink-0 rounded-lg border border-slate-300/80 shadow-xs"
                        style={{ backgroundColor: hex }}
                      />
                      <span className="font-mono text-xs font-semibold text-slate-700">
                        {hex}
                      </span>
                    </div>
                  ))}
                </div>

                <Link
                  to="/contact"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-[14px] font-semibold text-white shadow-sm hover:bg-blue-700"
                >
                  Request a Similar Project
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>
          </div>

          <div className="mt-16 border-t border-slate-200/80 pt-14">
            <h2 className="font-display text-2xl font-bold text-slate-950">
              More Graphic Design Work
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {relatedProjects.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/work/${rel.slug}`}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-200"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <MediaCover item={rel} />
                  </div>
                  <div className="p-4">
                    <p className="text-xs font-semibold text-blue-600">{rel.category}</p>
                    <h3 className="mt-1 font-display text-base font-bold text-slate-950 group-hover:text-blue-700">
                      {rel.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <DirectContactStrip />
    </main>
  );
}

export function BlogDetailPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) return <Navigate to="/blogs" replace />;

  const relatedPosts = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <main className="flex-1 bg-white">
      <article>
        <header className="hero-backdrop border-b border-slate-200/80 py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-[14px] font-semibold text-slate-700 shadow-xs transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Design Journal
            </Link>

            <div className="mt-7 flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-600">
              <span className="rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-blue-700 uppercase">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-slate-400" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-slate-400" />
                {post.readTime}
              </span>
              <span className="inline-flex items-center gap-1">
                <User className="h-3.5 w-3.5 text-slate-400" />
                {post.author}
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 text-[17px] leading-relaxed text-slate-600">
              {post.excerpt}
            </p>

            <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.28)]">
              <div className="aspect-[16/9] w-full">
                <MediaCover item={post} />
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-16">
          {/* Key Takeaways Callout */}
          <div className="rounded-3xl border border-blue-200/80 bg-blue-50/60 p-6 sm:p-7">
            <h2 className="text-xs font-bold tracking-[0.12em] text-blue-700 uppercase">
              Key Takeaways
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-[15px] text-slate-800">
              {post.takeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-blue-600" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Full Structured Article Content */}
          <div className="mt-10 space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950">
                  {section.heading}
                </h2>
                <div className="mt-3.5 space-y-4">
                  {section.paragraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className="text-[16px] leading-[1.85] text-slate-700"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="border-t border-slate-200/80 bg-slate-50/60 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="font-display text-2xl font-bold text-slate-950">
            More from the Design Journal
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.id}
                to={`/blogs/${rel.slug}`}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-200"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <MediaCover item={rel} />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold text-blue-600">
                    {rel.category} · {rel.readTime}
                  </p>
                  <h3 className="mt-1.5 font-display text-[17px] leading-snug font-bold text-slate-950 group-hover:text-blue-700">
                    {rel.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <DirectContactStrip />
    </main>
  );
}
