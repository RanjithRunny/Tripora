import { PhotographyPage } from '@/pages/PhotographyPage';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { DesignSystemPage } from '@/pages/DesignSystemPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { HomePage } from '@/pages/HomePage';
import { DestinationsPage } from '@/pages/DestinationsPage';
import { CountryPage } from '@/pages/CountryPage';
import { CityPage } from '@/pages/CityPage';
import { FoodPage, CountryCuisinePage, CityCuisinePage, DishPage } from '@/pages/FoodPage';
import { BudgetPlannerPage } from '@/pages/BudgetPlannerPage';
import { SearchPage } from './pages/SearchPage';
import { AboutPage } from '@/pages/UtilityPages';

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-background text-text">
        <Header />
        <main className="flex-1">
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
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
