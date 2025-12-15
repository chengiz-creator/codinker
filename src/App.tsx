import React from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import HeroPage from "./pages/HeroPage";
import PricingPage from "./pages/PricingPage";
import BlogPage from "./pages/BlogPage";
import ContactPage from "./pages/ContactPage";
import ServicesPage from "./pages/ServicesPage";

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HeroPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/contact-us" element={<ContactPage />} />
      </Routes>
    </Router>
  );
};

export default App;
