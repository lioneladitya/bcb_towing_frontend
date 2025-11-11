// src/pages/cekPesanan.jsx
import React from "react";
import Navbar from "../../components/Fragments/Navbar";
import Footer from "../../components/Fragments/Footer";
import CekPesanan from "../../components/Fragments/CekPesananContent";

const cekPesananPage = () => {
  return (
    <div className="font-sans">
      <Navbar />
      <main className="bg-gray-50">
      <CekPesanan/>
      </main>
      <Footer />
    </div>
  );
};

export default cekPesananPage;