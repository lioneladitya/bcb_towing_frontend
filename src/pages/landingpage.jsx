// src/pages/LandingPage.jsx
import React from "react";
import Navbar from "../components/Fragments/Navbar";
import Footer from "../components/Fragments/Footer";
import Slider from "../components/Fragments/Hero/Slider";
import Gallery from "../components/Fragments/Gallery";
import QuickBooking from "../components/Fragments/QuickBooking";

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
      <Slider />
      <QuickBooking />
      {/* 👇 WRAP GALLERY DENGAN ID "galeri" */}
      <div id="galeri">
        <Gallery images={galleryImages} />
      </div>
      <Footer />
    </div>
  );
}

export default LandingPage;