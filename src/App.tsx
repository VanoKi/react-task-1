import { Route, Routes } from 'react-router';
import { AppLayout } from './AppLayout.tsx';

function CatalogPage() {
  return <h2>Каталог товаров</h2>;
}

export function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<CatalogPage />} />
      </Route>
    </Routes>
  );
}
