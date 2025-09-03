import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const AppNavbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const sections = ["home", "services", "products"];

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);

      // Section detection logic
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = -72; // Adjust for navbar height
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setActiveSection(sectionId);
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav 
      className={`navbar navbar-expand-lg fixed-top ${scrolled ? 'navbar-scrolled' : 'navbar-transparent'}`}
    >
      <div className="container">
        {/* Brand/Logo with image placeholder */}
        <a className="navbar-brand" href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>
          <img 
            src="../logo.svg" 
            alt="Logo" 
            className="d-inline-block align-text-top me-2"
            style={{  maxWidth: '100px' }}
          />

        </a>
        
        {/* Mobile menu toggle */}
        <button 
          className="navbar-toggler" 
          type="button" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation"
          style={{ border: 'none' }}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        {/* Navigation items */}
        <div className={`collapse navbar-collapse ${mobileMenuOpen ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            {sections.map((section) => (
              <li className="nav-item" key={section}>
                <a
                  className={`nav-link ${activeSection === section ? 'active' : ''}`}
                  href={`#${section}`}
                  onClick={(e) => { e.preventDefault(); scrollToSection(section); }}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              </li>
            ))}
          </ul>
          
          {/* Call-to-action button */}
          <div className="d-flex ms-lg-3">
            <button className="btn btn-primary rounded-pill px-4"  onClick={() => scrollToSection?.("contact")}>Contact us</button>
          </div>
        </div>
      </div>

      {/* Custom CSS for the navbar */}
      <style>{`
    
        .navbar-transparent {
          background: transparent;
          transition: all 0.3s ease;
        }
        
        .navbar-scrolled {
          background-color: var(--card);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }
        
        .navbar-brand {
          font-weight: 700;
          font-size: 1.5rem;
          display: flex;
          align-items: center;
        }
        
        .brand-text {
          color: var(--secondarytext);
        }
        
        .brand-accent {
          color: var(--primary);
        }
        
        .nav-link {
          position: relative;
          margin: 0 0.5rem;
          color: var(--secondarytext);
          transition: color 0.3s ease;
        }
        
        .nav-link:hover {
          color: var(--primary) !important;
        }
        
        .nav-link.active {
          color: var(--primary) !important;
          font-weight: 600;
        }
        
        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0.5rem;
          right: 0.5rem;
          height: 2px;
          background-color: var(--primary);
        }
        
        .btn-primary {
          background-color: var(--primary);
          border-color: var(--primary);
        }
        
        .btn-primary:hover {
          background-color: var(--primary-dark);
          border-color: var(--primary-dark);
        }
        
        .navbar-toggler:focus {
          box-shadow: 0 0 0 2px var(--primary-light);
        }
        
        @media (max-width: 991.98px) {
          .navbar-collapse {
            background-color: var(--card);
            padding: 1rem;
            border-radius: 8px;
            margin-top: 0.5rem;
            box-shadow: ${scrolled ? '0 5px 15px rgba(0, 0, 0, 0.1)' : 'none'};
          }
        }
      `}</style>
    </nav>
  );
};

export default AppNavbar;