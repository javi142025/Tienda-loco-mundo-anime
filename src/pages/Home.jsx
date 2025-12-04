import React from 'react';
import Banner from '../components/Banner';
import { useProducts } from '../contexts/ProductsContext';
import FeaturedProductsSlider from '../components/FeaturedProductsSlider';

export default function Home() {
  const { products } = useProducts();
  const featured = products.filter(p => p.featured);

  return (
    <div>
      <Banner />

      <div className="container my-4">
        <h3 className="mb-3">Productos destacados</h3>

        {featured.length > 0 ? (
          <FeaturedProductsSlider products={featured} />
        ) : (
          <p className="text-muted">No hay productos destacados todavía</p>
        )}
      </div>
    </div>
  );
}
