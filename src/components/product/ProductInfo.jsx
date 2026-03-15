import { useState } from "react";
import RatingStars from "../common/RatingStars";
import formatCurrency from "../../utils/formatCurrency";
import TrustBadges from "../common/TrustBadges";
import AddToCartButton from "./AddToCartButton";
import useCart from "../../hooks/useCart";

const ProductInfo = ({ product }) => {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || "");

  const handleAdd = () => {
    addToCart(product, selectedSize);
    alert("Product added to cart");
  };

  return (
    <div className="product-info">
      <p className="product-category">{product.category}</p>
      <h1>{product.title}</h1>
      <RatingStars rating={product.rating} reviews={product.reviews} />

      <div className="price-row detail-price">
        <span className="price">{formatCurrency(product.price)}</span>
        <span className="compare-price">{formatCurrency(product.compareAt)}</span>
      </div>

      <p className="detail-desc">{product.description}</p>

      <div className="benefits-list">
        {product.benefits.map((benefit, index) => (
          <span key={index} className="benefit-pill">
            {benefit}
          </span>
        ))}
      </div>

      <div className="size-section">
        <h4>Select Size</h4>
        <div className="size-options">
          {product.sizes.map((size) => (
            <button
              key={size}
              className={`size-btn ${selectedSize === size ? "active-size" : ""}`}
              onClick={() => setSelectedSize(size)}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <AddToCartButton onAdd={handleAdd} />
      <TrustBadges />
    </div>
  );
};

export default ProductInfo;