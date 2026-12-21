import { useOutletContext, useParams } from 'react-router';
import type { Product } from '../types/products.ts';

export function ProductDetailsPage() {
  const { products, isLoading } = useOutletContext<{
    products: Product[];
    isLoading: boolean;
  }>();
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));

  return (
    <>
      {isLoading ? (
        <p>Loading product...</p>
      ) : !product ? (
        <p>Product not found.</p>
      ) : (
        <article>
          <img src={product.thumbnail} alt={product.title} />
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          <p>Price: ${product.price.toFixed(2)}</p>
        </article>
      )}
    </>
  );
}
