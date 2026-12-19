import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useLayoutEffect, useRef } from "react";
import { BrowserRouter, Route, Routes, useLocation, useNavigationType } from "react-router-dom";
import { getPageMetadata } from "@/lib/page-metadata";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
// import NotificationBanner from "@/components/NotificationBanner";
import Index from "./pages/Index.tsx";
import Tournaments from "./pages/Tournaments.tsx";
import CalendarPage from "./pages/CalendarPage.tsx";
import Services from "./pages/Services.tsx";
import EventPhotography from "./pages/EventPhotography.tsx";
import About from "./pages/About.tsx";
import Albums from "./pages/Albums.tsx";
import Contact from "./pages/Contact.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

function PageMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, description } = getPageMetadata(pathname);
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
  }, [pathname]);

  return null;
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const previousPathname = useRef(pathname);

  useLayoutEffect(() => {
    const pageChanged = previousPathname.current !== pathname;
    previousPathname.current = pathname;

    if (pageChanged && navigationType !== "POP" && !hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname, hash, navigationType]);

  return null;
}
 
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <PageMetadata />
        <ScrollToTop />
        <Header />
        {/* <NotificationBanner
          type="new-album"
          title="5 Nations: Esch-sur-Alzette"
          message="The photos are now online!"
          actionLabel="View Album"
          actionHref="https://flic.kr/s/aHBqjD3Bdx"
        /> */}
        <main>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/event-photography" element={<EventPhotography />} />
            <Route path="/albums" element={<Albums />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
