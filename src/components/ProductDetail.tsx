import React from 'react';
import { useDispatch } from 'react-redux';
import { Product } from '../store/slices/productsSlice';
import { addToCart } from '../store/slices/cartSlice';
import { AppDispatch } from '../store/store';
import './ProductDetail.css';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onClose }) => {
  const dispatch = useDispatch<AppDispatch>();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <div className="product-detail-overlay" onClick={onClose}>
      <div className="product-detail-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        
        <div className="product-detail-content">
          <div className="product-detail-image">
            <img src={product.image} alt={product.title} />
          </div>
          
          <div className="product-detail-info">
            <h1 className="product-detail-title">{product.title}</h1>
            
            <div className="product-detail-rating">
              <span className="rating-stars">⭐ {product.rating.rate}</span>
              <span className="rating-count">({product.rating.count} reviews)</span>
            </div>
            
            <div className="product-detail-price">${product.price.toFixed(2)}</div>
            
            <div className="product-detail-category">
              Category: <span>{product.category}</span>
            </div>
            
            <div className="product-detail-description">
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>
            
            <button 
              className="product-detail-add-btn"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;