import { useState, useEffect } from "react";
import banner1 from "../assets/shivam/Floor-banner.png";
import banner2 from "../assets/shivam/banner.png";
import banner3 from "../assets/shivam/banner2.png";

export default function FloorBanner() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const bannerImages = [banner1, banner2, banner3];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === bannerImages.length - 1 ? 0 : prevIndex + 1,
      );
    }, 3000); 
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full bg-black border-y border-white">
      <div className="border-r border-white md:mr-5 lg:mr-10">
        <div className="border-l border-white md:ml-5 lg:ml-10">
          <div className="relative h-[60vh] md:h-[70vh] lg:h-[80vh] overflow-hidden">
            <img
              src={bannerImages[currentImageIndex]}
              alt="banner"
              className="absolute inset-0 w-full h-full object-cover transition duration-700"
            />

            <div className="absolute inset-0 bg-linear-to-t from-black via-black/30 to-transparent"></div>

            <div className="relative z-10 flex flex-col items-center justify-end text-center h-full pb-18 px-4">
              <h1 className="text-white font-semibold text-xl md:text-3xl lg:text-4xl leading-tight max-w-4xl">
                Floorplans
              </h1>

              <p className="text-white mt-3 text-sm md:text-base lg:text-xl max-w-xl">
                Residences and penthouses for the
                <br />
                discerning and curious
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
