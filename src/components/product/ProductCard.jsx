import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import RatingStars from "../common/RatingStars";
import formatCurrency from "../../utils/formatCurrency";
import calculateDiscount from "../../utils/calculateDiscount";
import useWishlist from "../../hooks/useWishlist";

const ProductCard = ({ product }) => {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const liked = isInWishlist(product.id);

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <div className="product-image-wrap" style={{ position: "relative" }}>
          <img src={product.image} alt={product.title} className="product-image" />
          <span className="badge">{product.badge}</span>

          <button
            onClick={handleWishlistClick}
            style={{
              position: "absolute",
              top: "12px",
              right: "12px",
              width: "38px",
              height: "38px",
              borderRadius: "50%",
              border: "none",
              background: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
              zIndex: 2,
            }}
          >
            <Heart
              size={18}
              fill={liked ? "currentColor" : "none"}
              strokeWidth={2}
            />
          </button>
        </div>
      </Link>

      <div className="product-content">
        <p className="product-category">{product.category}</p>
        <Link to={`/product/${product.id}`} className="product-title">
          {product.title}
        </Link>
        <RatingStars rating={product.rating} reviews={product.reviews} />
        <div className="price-row">
          <span className="price">{formatCurrency(product.price)}</span>
          <span className="compare-price">{formatCurrency(product.compareAt)}</span>
          <span className="discount">
            {calculateDiscount(product.price, product.compareAt)}% OFF
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;