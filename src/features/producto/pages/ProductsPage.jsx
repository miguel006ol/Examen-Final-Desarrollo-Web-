import React, { useEffect, useState } from 'react';
import { getProducts } from '../service/productoService';
import { ProductCard } from '../components/ProductCard';
import './ProductsPage.css';

export const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts()
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  if (loading) return <div className="loading">Cargando productos...</div>;

  return (
    <div className="products-container">
      <h2>Products Available</h2>
      <div className="products-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};