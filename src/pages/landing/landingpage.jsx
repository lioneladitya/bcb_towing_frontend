// src/pages/LandingPage.jsx
import React from "react";
import Navbar from "../../components/Fragments/Navbar";
import Footer from "../../components/Fragments/Footer";
import Hero from "../../components/Fragments/Hero";

// Data gambar Anda (bisa dari API nanti)
const galleryImages = [
  "/images/gallery1.jpg",
  "/images/gallery2.jpg",
  "/images/gallery3.jpg",
  // tambahkan sesuai kebutuhan
];

function LandingPage() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <Footer />
    </div>
  );
}

export default LandingPage;