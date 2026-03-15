import products from "../../data/products";
import ProductGrid from "./ProductGrid";
import SectionTitle from "../common/SectionTitle";

const RelatedProducts = ({ currentId }) => {
  const related = products.filter((item) => item.id !== currentId).slice(0, 4);

  return (
    <section className="section">
      <div className="container">
        <SectionTitle title="Related Products" subtitle="You may also like these picks." />
        <ProductGrid products={related} />
      </div>
    </section>
  );
};

export default RelatedProducts;