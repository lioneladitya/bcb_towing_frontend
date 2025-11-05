import React from "react";
import Slider from "./hero/slider";
import Gallery from "./hero/gallery";
import QuickBooking from "./hero/QuickBooking";
import Service from "./hero/services";

// Data gambar galeri
const galleryImages = [
  "https://imgcdnblog.carmudi.com.ph/wp-content/uploads/2020/07/07223624/ZW-Jakarta-Towing_01.jpg",
  "https://www.sepedamotor.com/wp-content/uploads/2022/01/Atlas-Indonesia-agt1.jpg",
  "https://cdn.otomotifnet.com/images/2021/12/15/towing-mobil-1639543732.jpg",
  "https://asset-a.grid.id/crop/0x0:0x0/700x465/photo/2021/09/15/towing-mobil-20210915-113442.jpg",
  "https://cdn-2.tstatic.net/tribunnews/foto/bank/images/layanan-towing-mobil.jpg",
  "https://asset.kompas.com/crops/5eVvV1cF2x4XxZfKd4J1qZf1j6Q=/0x0:780x520/780x520/data/photo/2021/03/15/604ef8c7e8e5f.jpg",
];

const Hero = () => {
  return (
    <div className="bg-white">
      <Slider />
      <QuickBooking />
      <Service />
      <section id="galeri" className=" bg-gray-50">
        <Gallery images={galleryImages} />
      </section>
    </div>
  );
};

export default Hero;
