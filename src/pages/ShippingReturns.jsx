const ShippingReturns = () => {
  return (
    <section className="section">
      <div className="container narrow">
        <div className="page-header">
          <h1>Shipping & Returns</h1>
          <p>Important information about delivery and returns.</p>
        </div>

        <div className="faq-list">
          <div className="faq-item">
            <h3>Shipping Policy</h3>
            <p>
              Orders are processed within 24–48 hours and delivered within
              3–7 business days depending on location.
            </p>
          </div>
          <div className="faq-item">
            <h3>Return Policy</h3>
            <p>
              Returns are accepted within 7 days for unused products in original
              packaging.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShippingReturns;