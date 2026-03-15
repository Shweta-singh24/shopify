const Newsletter = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="newsletter">
          <h2>Join our newsletter</h2>
          <p>Get updates on launches, offers, and skincare tips.</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email" />
            <button className="btn btn-primary">Subscribe</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;