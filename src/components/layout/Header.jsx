import { Link, NavLink, useNavigate } from "react-router-dom";
import { Heart, Menu, Search, ShoppingCart, X } from "lucide-react";
import { useMemo, useState } from "react";
import products from "../../data/products";
import useCart from "../../hooks/useCart";
import useWishlist from "../../hooks/useWishlist";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const navigate = useNavigate();

  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) return [];
    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const handleSearchClick = () => {
    setShowSearch((prev) => !prev);
  };

  const handleProductClick = (id) => {
    setSearchTerm("");
    setShowSearch(false);
    navigate(`/product/${id}`);
  };

  return (
    <header className="header">
      <div className="container nav">
        <Link to="/" className="logo">
          GlowMart
        </Link>

        <nav className="desktop-nav">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/shop">Shop</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/faq">FAQ</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        <div
          className="nav-icons"
          style={{ position: "relative", display: "flex", alignItems: "center", gap: "10px" }}
        >
          {showSearch && (
            <div style={{ position: "relative" }}>
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: "220px",
                  padding: "10px 14px",
                  border: "1px solid #ddd",
                  borderRadius: "999px",
                  outline: "none",
                  fontSize: "14px",
                }}
              />

              {searchTerm && filteredProducts.length > 0 && (
                <div
                  style={{
                    position: "absolute",
                    top: "48px",
                    left: 0,
                    width: "100%",
                    background: "#fff",
                    border: "1px solid #eee",
                    borderRadius: "12px",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                    zIndex: 1000,
                    overflow: "hidden",
                  }}
                >
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => handleProductClick(product.id)}
                      style={{
                        padding: "10px 14px",
                        cursor: "pointer",
                        borderBottom: "1px solid #f3f3f3",
                      }}
                    >
                      <div style={{ fontWeight: "500" }}>{product.title}</div>
                      <div style={{ fontSize: "12px", color: "#777" }}>
                        {product.category}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <button className="icon-btn" onClick={handleSearchClick}>
            <Search size={18} />
          </button>

          <Link to="/wishlist" className="icon-btn cart-btn">
            <Heart size={18} />
            {wishlistCount > 0 && <span className="cart-count">{wishlistCount}</span>}
          </Link>

          <Link to="/cart" className="icon-btn cart-btn">
            <ShoppingCart size={18} />
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </Link>

          <button className="menu-btn" onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-menu">
          <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/shop" onClick={() => setOpen(false)}>Shop</NavLink>
          <NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink>
          <NavLink to="/faq" onClick={() => setOpen(false)}>FAQ</NavLink>
          <NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>
          <NavLink to="/wishlist" onClick={() => setOpen(false)}>Wishlist</NavLink>
          <NavLink to="/cart" onClick={() => setOpen(false)}>Cart</NavLink>
        </div>
      )}
    </header>
  );
};

export default Header;