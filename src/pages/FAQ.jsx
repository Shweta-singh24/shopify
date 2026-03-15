import faq from "../data/faq";

const FAQ = () => {
  return (
    <section className="section">
      <div className="container narrow">
        <div className="page-header">
          <h1>Frequently Asked Questions</h1>
          <p>Helpful answers for a better shopping experience.</p>
        </div>

        <div className="faq-list">
          {faq.map((item) => (
            <div key={item.id} className="faq-item">
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;