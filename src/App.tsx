import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MotionConfig } from 'framer-motion';
import { PublicLayout } from './layouts/PublicLayout';
import { ToastHost } from './components/ToastHost';
import { HomePage } from './pages/HomePage';

const ProductsPage = lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage }))
);
const CustomManufacturingPage = lazy(() =>
  import('./pages/CustomManufacturingPage').then((m) => ({ default: m.CustomManufacturingPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ExhibitionsPage = lazy(() =>
  import('./pages/ExhibitionsPage').then((m) => ({ default: m.ExhibitionsPage }))
);
const CertificatesPage = lazy(() =>
  import('./pages/CertificatesPage').then((m) => ({ default: m.CertificatesPage }))
);
const CatalogPage = lazy(() =>
  import('./pages/CatalogPage').then((m) => ({ default: m.CatalogPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const LegalPage = lazy(() =>
  import('./pages/LegalPage').then((m) => ({ default: m.LegalPage }))
);
const AdminAuthGate = lazy(() =>
  import('./admin/AdminAuthGate').then((m) => ({ default: m.AdminAuthGate }))
);

function RouteFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#F4F5F7]">
      <div className="w-7 h-7 border-2 border-[#101820]/20 border-t-[#F5B820] rounded-full animate-spin" aria-label="Loading" />
    </div>
  );
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      gcTime: 5 * 60_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route element={<PublicLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/products/:slug" element={<ProductDetailPage />} />
                <Route path="/quote" element={<Navigate to="/contact" replace />} />
                <Route path="/custom-manufacturing" element={<CustomManufacturingPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/exhibitions" element={<ExhibitionsPage />} />
                <Route path="/certificates" element={<CertificatesPage />} />
                <Route path="/catalog" element={<CatalogPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy" element={<LegalPage type="privacy" />} />
                <Route path="/terms" element={<LegalPage type="terms" />} />
              </Route>
              <Route path="/admin/*" element={<AdminAuthGate />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
        <ToastHost />
      </MotionConfig>
    </QueryClientProvider>
  );
}
