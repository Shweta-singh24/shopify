const ProductGallery = ({ product }) => {
  return (
    <div className="product-gallery">
      <img src={product.image} alt={product.title} className="product-detail-image" />
    </div>
  );
};

export default ProductGallery;