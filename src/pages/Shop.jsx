import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import products from "../data/products";
import ProductGrid from "../components/product/ProductGrid";

const Shop = () => {
  const [category, setCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();
  const searchInputRef = useRef(null);

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  useEffect(() => {
    if (searchParams.get("search") === "open") {
      setShowSearch(true);

      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);

      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;

      const matchesSearch =
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [category, searchTerm]);

  return (
    <section className="section">
      <div className="container">
        <div className="page-header">
          <h1>Shop All</h1>
          <p>Browse our premium skincare and beauty collection.</p>
        </div>

        {showSearch && (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: "24px",
            }}
          >
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: "100%",
                maxWidth: "420px",
                padding: "12px 16px",
                border: "1px solid #dcdcdc",
                borderRadius: "10px",
                outline: "none",
                fontSize: "16px",
              }}
            />
          </div>
        )}

        <div className="filter-row">
          {categories.map((item) => (
            <button
              key={item}
              className={`filter-btn ${category === item ? "active-filter" : ""}`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {filteredProducts.length === 0 ? (
          <p style={{ textAlign: "center", marginTop: "20px" }}>
            No products found.
          </p>
        ) : (
          <ProductGrid products={filteredProducts} />
        )}
      </div>
    </section>
  );
};

export default Shop;