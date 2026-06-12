import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ProductCard.css'; 

export const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  
  const imageUrl = product.images[0]?.startsWith('http') 
    ? product.images[0] 
    : 'https://via.placeholder.com/600x400?text=No+Image';

  return (
    <div className="product-card" onClick={() => navigate(`/producto/${product.id}`)}>
      <div className="product-card-image-container">
        <img src={imageUrl} alt={product.title} />
      </div>
      <div className="product-card-info">
        <h3 className="product-card-title">{product.title}</h3>
        <p className="product-card-description">{product.description}</p>
        <div className="product-card-price">${product.price}</div>
      </div>
    </div>
  );
};