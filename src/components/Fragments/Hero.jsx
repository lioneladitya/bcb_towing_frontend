import React from "react";
import Slider from "./hero/slider";
import Gallery from "./hero/gallery";
import QuickBooking from "./hero/QuickBooking";
import Service from "./hero/services";

// Data gambar galeri
const galleryImages = [
  "https://imgcdnblog.carmudi.com.ph/wp-content/uploads/2020/07/07223624/ZW-Jakarta-Towing_01.jpg",
  "https://github.com/lioneladitya/IF22A-ElGasing/blob/master/public/towing6.jpg?raw=true",
  "https://github.com/lioneladitya/IF22A-ElGasing/blob/master/public/towing1.jpg?raw=true",
  "https://github.com/lioneladitya/IF22A-ElGasing/blob/master/public/towing2.jpg?raw=true",
  "https://github.com/lioneladitya/IF22A-ElGasing/blob/master/public/towing3.jpg?raw=true",
  "https://github.com/lioneladitya/IF22A-ElGasing/blob/master/public/towing4.jpg?raw=true",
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
