import { Link, Outlet } from 'react-router';

export const AppLayout = () => {
  return (
    <>
      <header>
        <h1>Product Catalog</h1>
        <nav>
          <Link to="/">Catalog</Link>
          <Link to="/about">About</Link>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </>
  );
};
