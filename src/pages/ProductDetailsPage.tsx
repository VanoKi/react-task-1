import { useParams } from 'react-router';

export function ProductDetailsPage() {
  const { id } = useParams();

  return <h2>Детали товара {id}</h2>;
}
