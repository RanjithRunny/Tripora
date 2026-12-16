import { lazy, Suspense } from 'react';
import { RouteMetadata } from './RouteMetadata';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HomePage } from '@/pages/HomePage';
const PhotographyPage = lazy(() =>
  import('@/pages/PhotographyPage').then((m) => ({ default: m.PhotographyPage })),
);
const DesignSystemPage = lazy(() =>
  import('@/pages/DesignSystemPage').then((m) => ({ default: m.DesignSystemPage })),
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);
const DestinationsPage = lazy(() =>
  import('@/pages/DestinationsPage').then((m) => ({ default: m.DestinationsPage })),
);
const CountryPage = lazy(() =>
  import('@/pages/CountryPage').then((m) => ({ default: m.CountryPage })),
);
const CityPage = lazy(() => import('@/pages/CityPage').then((m) => ({ default: m.CityPage })));
const FoodPage = lazy(() => import('@/pages/FoodPage').then((m) => ({ default: m.FoodPage })));
const CountryCuisinePage = lazy(() =>
  import('@/pages/FoodPage').then((m) => ({ default: m.CountryCuisinePage })),
);
const CityCuisinePage = lazy(() =>
  import('@/pages/FoodPage').then((m) => ({ default: m.CityCuisinePage })),
);
const DishPage = lazy(() => import('@/pages/FoodPage').then((m) => ({ default: m.DishPage })));
const BudgetPlannerPage = lazy(() =>
  import('@/pages/BudgetPlannerPage').then((m) => ({ default: m.BudgetPlannerPage })),
);
const SearchPage = lazy(() =>
  import('./pages/SearchPage').then((m) => ({ default: m.SearchPage })),
);
const AboutPage = lazy(() =>
  import('@/pages/UtilityPages').then((m) => ({ default: m.AboutPage })),
);

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-background text-text">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-2 focus:z-50 focus:bg-white focus:p-3"
        >
          Skip to content
        </a>
        <Header />
        <RouteMetadata />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          <Suspense
            fallback={
              <p className="p-6" role="status">
                Loading page...
              </p>
            }
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/destinations" element={<DestinationsPage />} />
              <Route path="/destinations/:countrySlug" element={<CountryPage />} />
              <Route path="/destinations/:countrySlug/:citySlug" element={<CityPage />} />
              <Route path="/food" element={<FoodPage />} />
              <Route path="/food/country/:countrySlug" element={<CountryCuisinePage />} />
              <Route path="/food/country/:countrySlug/:citySlug" element={<CityCuisinePage />} />
              <Route path="/food/:dishSlug" element={<DishPage />} />
              <Route path="/photography" element={<PhotographyPage />} />
              <Route path="/budget-planner" element={<BudgetPlannerPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/404" element={<NotFoundPage />} />
              <Route path="/design-system" element={<DesignSystemPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
