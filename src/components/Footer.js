import React from "react";

const Footer = ({ scrollToSection }) => {
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription logic here
    alert("Thank you for subscribing to our newsletter!");
  };

  return (
    <footer 
      className="footer py-5"
      style={{ 
        backgroundColor: "var(--secondarytext)", 
        color: "var(--canvas)" 
      }}
    >
      <div className="container">
        <div className="row">
          {/* Company Info */}
          <div className="col-12 col-md-6 col-lg-3 mb-4">
            <div className="footer-section">
              <div className="footer-logo d-flex align-items-center mb-3">
                <a className="navbar-brand" href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>
          <img 
            src="../logo.svg" 
            alt="Logo" 
            className="d-inline-block align-text-top me-2"
            style={{  maxWidth: '100px' }}
          />

        </a>
              </div>
              <p style={{ 
                opacity: 0.9,
                color: "var(--canvas)" 
              }}>
                Engineering the Next Vision in Technology
              </p>
              <p 
                className="copyright mt-4"
                style={{ 
                  opacity: 0.9, 
                  fontSize: "0.9rem",
                  color: "var(--canvas)" 
                }}
              >
                © 2025 Vions Tech. All rights reserved.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-6 col-md-3 col-lg-2 mb-4">
            <div className="footer-section">
              <h5 
                className="mb-3 fw-bold"
                style={{ color: "var(--card)" }}
              >
                Quick Links
              </h5>
              <ul className="list-unstyled">
                {["home", "vision", "mission", "products", "team"].map((item) => (
                  <li key={item} className="mb-2">
                    <button
                      onClick={() => scrollToSection(item)}
                      className="p-0 border-0 bg-transparent text-start"
                      style={{
                        color: "var(--canvas)",
                        opacity: 0.9,
                        transition: "all 0.2s ease",
                        cursor: "pointer",
                        fontWeight: 500
                      }}
                      onMouseOver={(e) => {
                        e.target.style.opacity = 1;
                        e.target.style.color = "var(--primary-light)";
                      }}
                      onMouseOut={(e) => {
                        e.target.style.opacity = 0.9;
                        e.target.style.color = "var(--canvas)";
                      }}
                    >
                      {item.charAt(0).toUpperCase() + item.slice(1)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Products */}
          <div className="col-6 col-md-3 col-lg-4 mb-4">
            <div className="footer-section">
              <h5 
                className="mb-3 fw-bold"
                style={{ color: "var(--card)" }}
              >
                Products 
              </h5>
              <ul className="list-unstyled">
                {[
                  "Contactless Water Dispenser",
                  "Smart Energy Monitoring Devices",
                  "Smart Facility Monitoring System",
                  "IoT Automation Gateways",


                ].map((product) => (
                  <li key={product} className="mb-2">
                    <a
                      href="#products"
                      style={{
                        color: "var(--canvas)",
                        opacity: 0.9,
                        textDecoration: "none",
                        transition: "all 0.2s ease",
                        fontWeight: 500
                      }}
                      onMouseOver={(e) => {
                        e.target.style.opacity = 1;
                        e.target.style.color = "var(--primary-light)";
                      }}
                      onMouseOut={(e) => {
                        e.target.style.opacity = 0.9;
                        e.target.style.color = "var(--canvas)";
                      }}
                    >
                      {product}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div className="col-12 col-md-6 col-lg-3 mb-4">
            <div className="footer-section">
              <h5 
                className="mb-3 fw-bold"
                style={{ color: "var(--card)" }}
              >
                Newsletter
              </h5>
              <p style={{ 
                opacity: 0.9,
                color: "var(--canvas)" 
              }}>
                Subscribe to our newsletter for the latest updates.
              </p>
              <form 
                className="newsletter-form mt-3 d-flex"
                onSubmit={handleNewsletterSubmit}
              >
                <input 
                  type="email" 
                  placeholder="Your email" 
                  required
                  className="form-control me-2"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.15)",
                    border: "1px solid rgba(255, 255, 255, 0.3)",
                    color: "var(--canvas)",
                    borderRadius: "8px",
                    padding: "12px 16px",
                    "::placeholder": {
                      color: "rgba(255, 255, 255, 0.7)"
                    }
                  }}
                />
                <button 
                  type="submit"
                  className="d-flex align-items-center justify-content-center"
                  style={{
                    width: 50,
                    backgroundColor: "var(--primary)",
                    border: "none",
                    borderRadius: "8px",
                    color: "white",
                    transition: "all 0.3s ease"
                  }}
                  onMouseOver={(e) => {
                    e.target.style.backgroundColor = "var(--primary-dark)";
                  }}
                  onMouseOut={(e) => {
                    e.target.style.backgroundColor = "var(--primary)";
                  }}
                >
                  <i className="fas fa-paper-plane"></i>
                </button>
              </form>
              <small style={{ 
                opacity: 0.8,
                color: "var(--canvas)",
                display: "block",
                marginTop: "8px"
              }}>
                We respect your privacy. Unsubscribe at any time.
              </small>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div 
          className="my-4"
          style={{ 
            height: 1, 
            backgroundColor: "rgba(255, 255, 255, 0.3)" 
          }}
        ></div>

        {/* Bottom Section */}
        <div className="row align-items-center">
          <div className="col-md-6 mb-3 mb-md-0">
            <div style={{ 
              opacity: 0.9,
              color: "var(--canvas)" 
            }}>
              <span className="d-inline-block me-3">
                <i className="fas fa-shield-alt me-1"></i> Secure & Reliable
              </span>
              <span className="d-inline-block">
                <i className="fas fa-award me-1"></i> Quality Guaranteed
              </span>
            </div>
          </div>
          
          <div className="col-md-6">
            <div className="d-flex justify-content-md-end justify-content-center">
              {[
                { icon: "fab fa-linkedin", url: "#" },
                { icon: "fab fa-twitter", url: "#" },
                { icon: "fab fa-facebook", url: "#" },
                { icon: "fab fa-instagram", url: "#" },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  className="d-flex align-items-center justify-content-center rounded-3 mx-2"
                  style={{
                    width: 40,
                    height: 40,
                    backgroundColor: "rgba(255, 255, 255, 0.15)",
                    color: "var(--canvas)",
                    transition: "all 0.3s ease",
                    textDecoration: "none"
                  }}
                  onMouseOver={(e) => {
                    e.target.style.backgroundColor = "var(--primary)";
                    e.target.style.color = "white";
                  }}
                  onMouseOut={(e) => {
                    e.target.style.backgroundColor = "rgba(255, 255, 255, 0.15)";
                    e.target.style.color = "var(--canvas)";
                  }}
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Inline CSS for placeholder styling */}
      <style>
        {`
          input::placeholder {
            color: rgba(255, 255, 255, 0.7) !important;
          }
        `}
      </style>
    </footer>
  );
};

export default Footer;