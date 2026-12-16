import { Route, Routes } from 'react-router';
import { AppLayout } from './AppLayout.tsx';

function CatalogPage() {
  return <h2>Каталог товаров</h2>;
}

function AboutPage() {
  return <h2>About</h2>;
}

export function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<CatalogPage />} />
        <Route path="about" element={<AboutPage />} />
      </Route>
    </Routes>
  );
}
