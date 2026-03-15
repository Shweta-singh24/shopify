import ProductCard from "./ProductCard";

const ProductGrid = ({ products }) => {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={`${product.id}-${product.title}`} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;