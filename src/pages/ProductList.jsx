import React, { useEffect, useState } from 'react';
import { useProducts } from '../contexts/ProductsContext';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';

export default function ProductList(){
  const { products, loading, error, fetchAll } = useProducts();

  const [displayedProducts, setDisplayedProducts] = useState([]);

  useEffect(() => {
    setDisplayedProducts(products);
  }, [products]);

  const handleSearch = async (queryObj) => {
    let query = { q: '', category: '' };
    if (typeof queryObj === 'string') query.q = queryObj;
    else if (queryObj && typeof queryObj === 'object') query = { ...(queryObj) };

    const results = await fetchAll(query, false);
    setDisplayedProducts(results);
  };

  return (
    <div className="container my-4">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-3">
        <h3>PRODUCTOS</h3>
        <SearchBar onSearch={handleSearch} />
      </div>

      {loading && <p>Cargando...</p>}
      {error && <p className="text-danger">Error: {error}</p>}

      <div className="row g-3">
        {displayedProducts.map(p=> (
          <div key={p.id} className="col-12 col-md-6 col-lg-3">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </div>
  );
}
