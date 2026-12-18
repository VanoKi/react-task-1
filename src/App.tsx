import { Route, Routes } from 'react-router';
import { AppLayout } from './AppLayout.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { CatalogPage } from './pages/CatalogPage.tsx';
import { NotFoundPage } from './pages/NotFoundPage.tsx';
import { ProductDetailsPage } from './pages/ProductDetailsPage.tsx';
export function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<CatalogPage />}>
          <Route index element={null} />
          <Route path="products/:id" element={<ProductDetailsPage />} />
        </Route>
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
