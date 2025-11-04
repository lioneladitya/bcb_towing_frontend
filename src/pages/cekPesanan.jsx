// src/pages/cekPesanan.jsx
import React from "react";
import Navbar from "../components/Fragments/Navbar";
import Footer from "../components/Fragments/Footer";
import cekpesananContent from "../components/Fragments/cekpesananContent"; 

const cekPesananPage = () => {
  return (
    <div className="font-sans">
      <Navbar />
      <main className="bg-gray-50">
        <cekpesananContent />
      </main>
      <Footer />
    </div>
  );
};

export default cekPesananPage;