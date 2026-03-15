import { Link } from "react-router-dom";
import useWishlist from "../hooks/useWishlist";
import useCart from "../hooks/useCart";
import formatCurrency from "../utils/formatCurrency";

const Wishlist = () => {
  const { wishlistItems, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  return (
    <section className="section">
      <div className="container">
        <div className="page-header">
          <h1>My Wishlist</h1>
          <p>Your liked products will appear here.</p>
        </div>

        {wishlistItems.length === 0 ? (
          <p style={{ textAlign: "center" }}>No wishlist items yet.</p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "24px",
            }}
          >
            {wishlistItems.map((product) => (
              <div
                key={product.id}
                className="product-card"
                style={{
                  background: "#fff",
                  borderRadius: "18px",
                  overflow: "hidden",
                }}
              >
                <Link to={`/product/${product.id}`}>
                  <div className="product-image-wrap">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="product-image"
                    />
                  </div>
                </Link>

                <div className="product-content">
                  <p className="product-category">{product.category}</p>

                  <Link to={`/product/${product.id}`} className="product-title">
                    {product.title}
                  </Link>

                  <div className="price-row" style={{ marginTop: "10px" }}>
                    <span className="price">{formatCurrency(product.price)}</span>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      marginTop: "16px",
                      flexWrap: "wrap",
                    }}
                  >
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="btn btn-primary"
                      style={{ flex: 1 }}
                    >
                      Add to Cart
                    </button>

                    <button
                      onClick={() => toggleWishlist(product)}
                      className="btn"
                      style={{
                        flex: 1,
                        border: "1px solid #ddd",
                        background: "#fff",
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Wishlist;