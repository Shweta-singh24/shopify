import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.type === "textarea" ? "message" : e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowPopup(true);

    setFormData({
      name: "",
      email: "",
      message: ""
    });

    setTimeout(() => {
      setShowPopup(false);
    }, 3000);
  };

  return (
    <section className="section">
      <div className="container narrow">
        <div className="page-header">
          <h1>Contact Us</h1>
          <p>We would love to hear from you.</p>
        </div>

        <div className="content-card" style={{ position: "relative" }}>
          {showPopup && (
            <div
              style={{
                background: "#eafaf1",
                color: "#1f7a4d",
                border: "1px solid #b7ebc6",
                padding: "12px 16px",
                borderRadius: "10px",
                marginBottom: "16px",
                textAlign: "center",
                fontWeight: "500",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
              }}
            >
              Thanks for contacting us! Your message has been sent.
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="contact-grid">
              <input
                type="text"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <textarea
              rows="6"
              name="message"
              placeholder="Your message"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit" className="btn btn-primary">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;