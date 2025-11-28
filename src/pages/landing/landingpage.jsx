// src/pages/landing/landingpage.jsx
import React from "react";
import Navbar from "../../components/Fragments/Navbar";
import Footer from "../../components/Fragments/Footer";
import Hero from "../../components/Fragments/Hero";
// HAPUS import TawkToChat dari sini

const galleryImages = [
  "/images/gallery1.jpg",
  "/images/gallery2.jpg",
  "/images/gallery3.jpg",
];

function LandingPage() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <Footer />
      
      {/* HAPUS <TawkToChat /> dari sini */}
    </div>
  );
}

export default LandingPage;
