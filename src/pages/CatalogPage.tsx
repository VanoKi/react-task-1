import { Outlet } from 'react-router';

export function CatalogPage() {
  return (
    <>
      <h2>Каталог товаров</h2>
      <Outlet />
    </>
  );
}
