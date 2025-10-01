import React from 'react';
import { FaStar, FaRegStar } from "react-icons/fa";
import './ProductCard.css';

const renderStars = (rating = 0) => {
  const totalStars = 5;
  const stars = [];

  for (let i = 1; i <= totalStars; i++) {
    if (i <= rating) {
      stars.push(<FaStar key={i} className="star-icon" />);
    } else {
      stars.push(<FaRegStar key={i} className="star-icon empty" />);
    }
  }
  return stars;
};

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-info">
        <div className="product-name">{product.name}</div>
        <div className="product-prices">
          {product.oldPrice && (
            <span className="old-price">₫{product.oldPrice.toLocaleString()}</span>
          )}
          <span className="new-price">₫{product.price.toLocaleString()}</span>
        </div>
        <div className="product-meta">
          <div className="stars">
            {/* Sử dụng rating của sản phẩm để render sao */}
            {renderStars(product.rating)}
          </div>
          <div className="sold">{product.sold} Đã bán</div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;