import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import { getPageMetadata, type PagePath } from '@/lib/page-metadata';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Index from './pages/Index';
import CalendarPage from './pages/CalendarPage';
import Services from './pages/Services';
import EventPhotography from './pages/EventPhotography';
import About from './pages/About';
import Albums from './pages/Albums';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

const queryClient = new QueryClient();
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const pages = {
  '/': Index,
  '/services': Services,
  '/services/event-photography': EventPhotography,
  '/albums': Albums,
  '/calendar': CalendarPage,
  '/about': About,
  '/contact': Contact,
} satisfies Record<PagePath, React.ComponentType>;

function PageMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, description, canonicalUrl, robots } = getPageMetadata(pathname);
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[name="robots"]')?.setAttribute('content', robots);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonicalUrl ?? '');
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description);

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalUrl) {
      const link = canonical ?? document.createElement('link');
      link.rel = 'canonical';
      link.href = canonicalUrl;
      if (!canonical) document.head.append(link);
    } else {
      canonical?.remove();
    }
  }, [pathname]);

  return null;
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const previousPathname = useRef(pathname);

  useBrowserLayoutEffect(() => {
    const pageChanged = previousPathname.current !== pathname;
    previousPathname.current = pathname;

    if (pageChanged && navigationType !== 'POP' && !hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname, hash, navigationType]);

  return null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <PageMetadata />
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          {Object.entries(pages).map(([path, Page]) => <Route key={path} path={path} element={<Page />} />)}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
