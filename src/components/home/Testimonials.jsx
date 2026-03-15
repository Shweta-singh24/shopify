import testimonials from "../../data/testimonials";
import SectionTitle from "../common/SectionTitle";

const Testimonials = () => {
  return (
    <section className="section light-bg">
      <div className="container">
        <SectionTitle
          title="What Customers Say"
          subtitle="Social proof and trust signals for a stronger store feel."
        />
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <div className="testimonial-card" key={item.id}>
              <p>"{item.quote}"</p>
              <h4>{item.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;