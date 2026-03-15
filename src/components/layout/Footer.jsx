import { Link } from "react-router-dom";
import { Facebook, Instagram, Mail, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3>GlowMart</h3>
          <p>
            Premium skincare and beauty essentials designed for a clean,
            modern shopping experience.
          </p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <div className="footer-links">
            <Link to="/shop">Shop</Link>
            <Link to="/about">About</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h4>Policies</h4>
          <div className="footer-links">
            <Link to="/shipping&returns">Shipping & Returns</Link>
            <Link to="/faq">Help Center</Link>
          </div>
        </div>

        <div>
          <h4>Connect</h4>
          <div className="socials">
            <Instagram size={18} />
            <Facebook size={18} />
            <Twitter size={18} />
            <Mail size={18} />
          </div>
        </div>
      </div>
      <div className="footer-bottom">© 2026 GlowMart. All rights reserved.</div>
    </footer>
  );
};

export default Footer;