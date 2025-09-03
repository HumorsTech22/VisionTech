import React from "react";
import "./App.css";
import AppNavbar from "./components/AppNavbar";
import Hero from "./components/Hero";
import Vision from "./components/Vison";
import Mission from "./components/Mission";
import ServicesSection from "./components/ServicesSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

function App() {
  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    window.scrollTo({
      top: el.offsetTop - 80, // adjust for fixed nav
      behavior: "smooth",
    });
  };

  return (
    <div className="App">
      <AppNavbar />

      <Hero scrollToSection={scrollToSection} />
      <Vision />
      <Mission />

      {/* Services & Products */}
      <ServicesSection />
      <ProjectsSection />

      <ContactSection />
      <Footer scrollToSection={scrollToSection} />
    </div>
  );
}

export default App;
