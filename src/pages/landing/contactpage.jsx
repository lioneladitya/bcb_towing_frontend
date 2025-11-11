import React from "react";
import Navbar from "../../components/Fragments/Navbar";
import Footer from "../../components/Fragments/Footer";
import ContactContent from "../../components/Fragments/ContactContent"; // ubah nama import agar tidak bentrok

const ContactPage = () => {
  return (
    <>
      <Navbar />
      <main className="bg-gray-50">
        <ContactContent />
      </main>
      <Footer />
    </>
  );
};

export default ContactPage;
