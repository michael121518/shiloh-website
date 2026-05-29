import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import WhyChooseUs from "../components/WhyChooseUs";
import Portfolio from "../components/Portfolio";
import Process from "../components/Process";
import Technologies from "../components/Technologies";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import ClientEffects from "../components/ClientEffects";

export default function Home() {
  return (
    <>
      {/* Custom Cursor Circle element */}
      <div className="custom-cursor" aria-hidden="true"></div>

      {/* Modern Gradient Ambient Glow Backdrop */}
      <div className="mesh-bg" aria-hidden="true">
        <div className="glow-circle glow-1"></div>
        <div className="glow-circle glow-2"></div>
        <div className="glow-circle glow-3"></div>
      </div>

      {/* Client Side Interactivity Hook */}
      <ClientEffects />

      {/* Site Header */}
      <Navbar />

      {/* Main Page Layout */}
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Portfolio />
        <Process />
        <Technologies />
        <Testimonials />
        <Contact />
      </main>

      {/* Site Footer */}
      <Footer />
    </>
  );
}
