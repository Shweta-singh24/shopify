import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">Glow beyond basics</p>
          <h1>Discover skincare and beauty made for your daily ritual.</h1>
          <p className="hero-text">
            Shop bestselling serums, moisturizers, cleansers, and essentials in
            a premium storefront inspired by modern Shopify brands.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="btn btn-primary">Shop Now</Link>
            <Link to="/about" className="btn btn-outline">Our Story</Link>
          </div>
        </div>
        <div>
          <img
            src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80"
            alt="Beauty products"
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;