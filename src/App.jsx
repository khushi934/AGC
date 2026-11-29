import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import TruckCategoriesPage from './pages/TruckCategoriesPage';
import FindTruckPage from './pages/FindTruckPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';

const ROUTE_LIST = [
  { path: '/', element: <HomePage /> },
  { path: '/about', element: <AboutPage /> },
  { path: '/services', element: <ServicesPage /> },
  { path: '/truck-categories', element: <TruckCategoriesPage /> },
  { path: '/find-a-truck', element: <FindTruckPage /> },
  { path: '/contact', element: <ContactPage /> },
  { path: '/privacy-policy', element: <PrivacyPolicyPage /> },
  { path: '/terms-and-conditions', element: <TermsPage /> },
];

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-white text-slate-900">
          <Navbar />
          <main className="flex-1">
            <Routes>
              {/* English routes (default) */}
              {ROUTE_LIST.map((route) => (
                <Route key={route.path} path={route.path} element={route.element} />
              ))}

              {/* Hindi routes (/hi/*) */}
              {ROUTE_LIST.map((route) => {
                const hiPath = route.path === '/' ? '/hi' : `/hi${route.path}`;
                return <Route key={hiPath} path={hiPath} element={route.element} />;
              })}

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </BrowserRouter>
  );
}
