import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <>
      <h2>Page Not Found</h2>
      <Link to={'/'}>Go to Catalog</Link>
    </>
  );
}
