import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="section">
      <div className="container narrow">
        <div className="empty-state">
          <h1>404</h1>
          <p>Page not found.</p>
          <Link to="/" className="btn btn-primary">Go Home</Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;