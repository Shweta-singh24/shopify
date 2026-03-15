import collections from "../../data/collections";
import SectionTitle from "../common/SectionTitle";

const FeaturedCollections = () => {
  return (
    <section className="section">
      <div className="container">
        <SectionTitle
          title="Featured Collections"
          subtitle="Explore curated categories designed for every routine."
        />
        <div className="collection-grid">
          {collections.map((item) => (
            <div key={item.id} className="collection-card">
              <img src={item.image} alt={item.title} />
              <div className="collection-overlay">
                <h3>{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;