import React from "react";
import "./styles/globals.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import InteractiveDemo from "./components/InteractiveDemo";
import FeaturesGrid from "./components/FeaturesGrid";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App min-h-screen bg-[rgb(17,17,19)]">
      <Header />
      <main>
        <Hero />
        <InteractiveDemo />
        <FeaturesGrid />
        <Pricing />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
