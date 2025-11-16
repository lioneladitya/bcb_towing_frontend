import React from "react";
import Navbar from "../../components/Fragments/Navbar";
import Footer from "../../components/Fragments/Footer";
import PesananSukses from "../../components/Fragments/pesananSukses";

const PesananSuksesPage = () => {
  return (
    <>
      <Navbar />
      <main className="bg-gray-50">
        <PesananSukses />
      </main>
      <Footer />
    </>
  );
};

export default PesananSuksesPage;
