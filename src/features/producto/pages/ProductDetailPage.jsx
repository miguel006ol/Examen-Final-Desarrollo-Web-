import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../service/productoService';
import './ProductDetailPage.css';

export const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProductById(id)
      .then(data => {
        setProduct(data);
        setSelectedImage(data.images[0]);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, [id]);

  if (loading) return <div className="loading">Cargando detalle...</div>;
  if (!product) return <div>Producto no encontrado</div>;

  return (
    <div className="detail-container">
      <div className="gallery-section">
        <div className="thumbnails-panel">
          {product.images.map((img, index) => (
            <img 
              key={index} 
              src={img} 
              alt="thumbnail" 
              className={selectedImage === img ? 'active-thumb' : ''}
              onMouseEnter={() => setSelectedImage(img)}
            />
          ))}
        </div>
        <div className="main-image-panel">
          <img src={selectedImage} alt={product.title} />
        </div>
      </div>


      <div className="info-section">
        <span className="status-tag">Nuevo</span>
        <h1 className="detail-title">{product.title}</h1>
        <span className="category-tag">{product.category?.name || 'General'}</span>
        
        <div className="detail-price">${product.price}</div>
        <p className="shipping-text">Envío gratis</p>

        <div className="action-buttons">
          <button className="btn-buy">COMPRAR AHORA</button>
          <button className="btn-cart">AGREGAR AL CARRITO</button>
        </div>

        <div className="description-container">
          <h3>Acerca de este producto</h3>
          <p>{product.description}</p>
        </div>
      </div>
    </div>
  );
};