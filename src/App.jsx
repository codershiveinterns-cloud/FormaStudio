import { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useSearchParams,
} from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LegalPage from './components/LegalPage';
import DirectContactStrip from './components/DirectContactStrip';
import { CookieBanner, CookiePreferencesModal } from './components/CookieBanner';
import {
  BlogDetailPage,
  PortfolioDetailPage,
  ServiceDetailPage,
} from './components/DetailPages';
import {
  AboutSection,
  BlogsSection,
  ContactSection,
  FaqSection,
  HeroSection,
  PageHeader,
  PortfolioSection,
  PricingSection,
  ServicesSection,
  StudioHighlightsSection,
} from './components/HomeSections';

const COOKIE_STORAGE_KEY = 'formastudio_cookie_consent_v1';

function readSavedConsent() {
  try {
    const raw = window.localStorage.getItem(COOKIE_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function HomePage() {
  return (
    <main className="flex-1">
      <HeroSection />
      <ServicesSection />
      <PortfolioSection limit={3} />
      <StudioHighlightsSection />
      <BlogsSection limit={3} />
      <FaqSection limit={4} />
      <DirectContactStrip />
    </main>
  );
}

function AboutPage() {
  return (
    <main className="flex-1">
      <PageHeader
        eyebrow="About Our Studio"
        title="Focused exclusively on timeless graphic design."
        description="We help ambitious businesses stand out with thoughtfully crafted logos, packaging, print layouts, and cohesive social media visuals."
      />
      <AboutSection />
      <DirectContactStrip />
    </main>
  );
}

function ServicesPage() {
  return (
    <main className="flex-1">
      <PageHeader
        eyebrow="Services & Portfolio"
        title="Graphic Design Services Only"
        description="Explore all six graphic design disciplines, browse selected visual identity work, and pick a transparent package."
      />
      <ServicesSection showHeader={false} />
      <PortfolioSection />
      <PricingSection />
      <DirectContactStrip />
    </main>
  );
}

function BlogsPage() {
  return (
    <main className="flex-1">
      <PageHeader
        eyebrow="Design Journal"
        title="Insights on Branding, Type & Print"
        description="In-depth, research-based guides on CMYK vs. Pantone print preparation, minimalist identity systems, packaging finishes, and visual campaign craft."
      />
      <BlogsSection showHeader={false} />
      <DirectContactStrip />
    </main>
  );
}

function ContactPage() {
  const [searchParams] = useSearchParams();
  const service = searchParams.get('service') || '';

  return (
    <main className="flex-1">
      <PageHeader
        eyebrow="Start a Project"
        title="Contact FormaStudio"
        description="Reach us directly by email or phone, or send your graphic design project brief below for a quick turnaround quote."
      />
      <ContactSection preselectedService={service} />
    </main>
  );
}

function AppShell() {
  const navigate = useNavigate();
  const [cookieConsent, setCookieConsent] = useState(() => readSavedConsent());
  const [bannerVisible, setBannerVisible] = useState(() => !readSavedConsent());
  const [cookieModalOpen, setCookieModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(''), 3200);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const saveCookieConsent = (prefs, label) => {
    const payload = {
      necessary: true,
      analytics: Boolean(prefs.analytics),
      marketing: Boolean(prefs.marketing),
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
    setCookieConsent(payload);
    setBannerVisible(false);
    setCookieModalOpen(false);
    setToastMessage(label);
  };

  const handleAcceptAll = () =>
    saveCookieConsent(
      { analytics: true, marketing: true },
      'All cookie preferences saved.'
    );

  const handleRejectOptional = () =>
    saveCookieConsent(
      { analytics: false, marketing: false },
      'Essential cookies only saved.'
    );

  const handleSaveCustom = (prefs) =>
    saveCookieConsent(prefs, 'Custom cookie preferences saved.');

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/work/:slug" element={<PortfolioDetailPage />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/blogs/:slug" element={<BlogDetailPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route
          path="/privacy-policy"
          element={
            <LegalPage
              pageKey="privacy"
              cookieConsent={cookieConsent}
              onOpenCookieSettings={() => setCookieModalOpen(true)}
            />
          }
        />
        <Route
          path="/cookies-policy"
          element={
            <LegalPage
              pageKey="cookies"
              cookieConsent={cookieConsent}
              onOpenCookieSettings={() => setCookieModalOpen(true)}
            />
          }
        />
        <Route
          path="/terms-and-conditions"
          element={
            <LegalPage
              pageKey="terms"
              cookieConsent={cookieConsent}
              onOpenCookieSettings={() => setCookieModalOpen(true)}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer onOpenCookieSettings={() => setCookieModalOpen(true)} />

      <CookieBanner
        visible={bannerVisible}
        onAcceptAll={handleAcceptAll}
        onRejectOptional={handleRejectOptional}
        onOpenCustomize={() => setCookieModalOpen(true)}
        onOpenCookiesPolicy={() => navigate('/cookies-policy')}
        onDismiss={() => setBannerVisible(false)}
      />

      <CookiePreferencesModal
        open={cookieModalOpen}
        onClose={() => setCookieModalOpen(false)}
        initialPreferences={cookieConsent}
        onSavePreferences={handleSaveCustom}
        onAcceptAll={handleAcceptAll}
        onRejectOptional={handleRejectOptional}
        onOpenCookiesPolicy={() => navigate('/cookies-policy')}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-8 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-slate-700 bg-slate-950 px-5 py-2.5 text-[13.5px] font-medium text-white shadow-xl"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
