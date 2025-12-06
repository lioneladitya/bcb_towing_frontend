import React from "react";
import Slider from "./hero/slider";
import Gallery from "./hero/gallery";
import QuickBooking from "./hero/QuickBooking";
import Service from "./hero/services";

// Data gambar galeri
const galleryImages = [
  "https://raw.githubusercontent.com/lioneladitya/IF22A-ElGasing/375441aaaa29a8edfe8bda71c00f96a950211270/public/towing5.jpg",
  "https://github.com/lioneladitya/IF22A-ElGasing/blob/master/public/towing6.jpg?raw=true",
  "https://github.com/lioneladitya/IF22A-ElGasing/blob/master/public/towing1.jpg?raw=true",
  "https://github.com/lioneladitya/IF22A-ElGasing/blob/master/public/towing2.jpg?raw=true",
  "https://github.com/lioneladitya/IF22A-ElGasing/blob/master/public/towing3.jpg?raw=true",
  "https://github.com/lioneladitya/IF22A-ElGasing/blob/master/public/towing4.jpg?raw=true",
  "https://raw.githubusercontent.com/lioneladitya/IF22A-ElGasing/e77ad0b3f0226c53bd900c239cc748890ffe18d9/public/towing10.jpg",
  "https://raw.githubusercontent.com/lioneladitya/IF22A-ElGasing/e77ad0b3f0226c53bd900c239cc748890ffe18d9/public/towing8.jpg",
  "https://raw.githubusercontent.com/lioneladitya/IF22A-ElGasing/e77ad0b3f0226c53bd900c239cc748890ffe18d9/public/towing7.jpg",
  "https://raw.githubusercontent.com/lioneladitya/IF22A-ElGasing/e77ad0b3f0226c53bd900c239cc748890ffe18d9/public/towing10.jpg",
];

const Hero = () => {
  return (
    <div className="bg-white">
      <Slider />
      <QuickBooking />
      <section id="layanan">
        <Service />
      </section>
      <section id="galeri">
        <Gallery images={galleryImages} />
      </section>
    </div>
  );
};

export default Hero;
