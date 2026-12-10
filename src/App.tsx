/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Component, type ErrorInfo, type ReactNode } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';
import { CustomCursor } from '@/src/components/layout/CustomCursor';
import { Footer } from '@/src/components/layout/Footer';
import { Navbar } from '@/src/components/layout/Navbar';
import { Preloader } from '@/src/components/layout/Preloader';
import { SmoothScrollManager } from '@/src/components/motion/Reveal';
import { PortfolioProvider, usePortfolio } from '@/src/context/PortfolioContext';
import { MOTION_EASE } from '@/src/lib/motionConfig';
import { AboutPage } from '@/src/pages/AboutPage';
import { AdminPage } from '@/src/pages/AdminPage';
import { BlogDetailPage } from '@/src/pages/BlogDetailPage';
import { BlogPage } from '@/src/pages/BlogPage';
import { ContactPage } from '@/src/pages/ContactPage';
import { HomePage } from '@/src/pages/HomePage';
import { PrivacyPolicyPage, TermsPage } from '@/src/pages/LegalPages';
import { ProjectDetailPage } from '@/src/pages/ProjectDetailPage';
import { ProjectsPage } from '@/src/pages/ProjectsPage';
import { ServiceDetailPage, ServicesPage } from '@/src/pages/ServicesPage';

class AppErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message || 'Unexpected rendering error' };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Handled via fallback UI
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAF8F4] text-[#141413] p-6 text-center space-y-4">
          <h1 className="font-display text-3xl font-semibold">Something went wrong</h1>
          <p className="text-sm text-[#5C5A55] max-w-md">{this.state.message}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 rounded-lg bg-[#141413] text-white text-sm font-medium hover:bg-[#0066CC] transition-colors cursor-pointer"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function NotFoundPage() {
  return (
    <section className="min-h-screen pt-36 pb-24 px-5 text-center space-y-5 bg-[#FAF8F4]">
      <p className="font-tabular text-xs text-[var(--accent)]">404</p>
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#141413]">
        Page not found
      </h1>
      <p className="text-sm text-[#5C5A55]">
        The requested route does not exist or has moved.
      </p>
      <Link
        to="/"
        className="inline-block px-5 py-2.5 rounded-lg bg-[#141413] text-white text-sm font-medium hover:bg-[var(--accent)] transition-colors"
      >
        Return Home
      </Link>
    </section>
  );
}

function AppShell() {
  const location = useLocation();
  const { bootstrap } = usePortfolio();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#141413]">
      <Preloader
        brandName={bootstrap?.settings.brandName || 'Md Belal Hossain'}
        logoUrl={bootstrap?.settings.logoUrl || '/assets/aistudio/Belal_Logo_2_9a95ec9b.png'}
      />
      <CustomCursor />
      <SmoothScrollManager />
      <Navbar />

      <main className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: MOTION_EASE.settle }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/:slug" element={<ServiceDetailPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogDetailPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<PrivacyPolicyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      {!isAdminRoute && <Footer />}
      <Toaster position="bottom-right" richColors />
    </div>
  );
}

export default function App() {
  return (
    <AppErrorBoundary>
      <MotionConfig reducedMotion="user">
        <QueryClientProvider client={queryClient}>
          <PortfolioProvider>
            <BrowserRouter>
              <AppShell />
            </BrowserRouter>
          </PortfolioProvider>
        </QueryClientProvider>
      </MotionConfig>
    </AppErrorBoundary>
  );
}
