import { useParams } from "react-router-dom";
import products from "../data/products";
import ProductGallery from "../components/product/ProductGallery";
import ProductInfo from "../components/product/ProductInfo";
import RelatedProducts from "../components/product/RelatedProducts";

const ProductDetails = () => {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <section className="section">
        <div className="container">
          <h2>Product not found</h2>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="section">
        <div className="container product-detail-grid">
          <ProductGallery product={product} />
          <ProductInfo product={product} />
        </div>
      </section>

      <RelatedProducts currentId={product.id} />
    </>
  );
};

export default ProductDetails;