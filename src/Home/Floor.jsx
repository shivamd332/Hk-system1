import { useState, useEffect } from "react";
import img1 from "../assets/shivam/small-banner.png";
import img2 from "../assets/shivam/banner.png";
import img3 from "../assets/shivam/small-banner.png";
import img4 from "../assets/shivam/banner.png";
import img5 from "../assets/shivam/banner2.png";


export default function Floor() {
  const banners = [img1, img2, img3, img4, img5];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % banners.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-black mt-15 w-full border-t border-white">
      <div className="border-r border-white md:mr-5 lg:mr-10">
        <div className="border-l border-white md:ml-5 lg:ml-10 bg-[#4D4D4D]">
          <div className="text-center text-white font-bold py-3 border-b border-white md:-mx-5 lg:-mx-10 text-lg md:text-2xl lg:text-3xl">
            Upgraded Address. Upgraded Life.
          </div>

          <div className="relative">
            <div className=" relative mx-0 md:mx-20 lg:mx-30 ">
              <div className="hidden md:block absolute left-0 top-0 -bottom-10 w-0.5 bg-white"></div>
              <div className="hidden md:block absolute right-0 top-0 -bottom-10 w-0.5 bg-white"></div>
              <div className="hidden md:block absolute -left-45 md:-right-25 lg:-right-40 bottom-0 h-0.5 bg-white"></div>

              <img
                src={banners[index]}
                className="w-full h-60 md:h-80 lg:h-120 object-cover border border-white"
              />

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4 lg:translate-y-22 translate-y-14">
                <h2 className="text-lg md:text-2xl lg:text-4xl font-semibold">
                  Designed for modern luxury.
                </h2>

                <div className="lg:mt-12 mt-5 flex gap-3">
                  <button className="bg-[#4D4D4D] backdrop-blur px-1 lg:px-5 py-0.5 lg:py-2 rounded-full text-sm border border-white hover:bg-white hover:text-black transition cursor-pointer">
                    Floor Plan →
                  </button>

                  <button className="bg-[#4D4D4D] backdrop-blur px-1 lg:px-5 py-0.5 lg:py-2 rounded-full text-sm border border-white hover:bg-white hover:text-black transition cursor-pointer">
                    View Amenities →
                  </button>
                </div>
              </div>
            </div>

            <div className="absolute left-1/2 -translate-x-1/2 bottom-8 md:bottom-7.5">
              <div className="bg-white rounded-full px-1.5 md:px-3 py-1.5 md:py-2 flex md:gap-1.5 gap-1">
                {banners.map((_, i) => (
                  <span
                    key={i}
                    onClick={() => setIndex(i)}
                    className={`w-2 h-2 rounded-full cursor-pointer ${
                      index === i ? "bg-black" : "bg-black/30"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="border-b border-white md:-mx-5 lg:-mx-10 mt-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
