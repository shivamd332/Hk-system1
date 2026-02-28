import { useState, useEffect } from "react";
import img1 from "../assets/shivam/room.png";
import img2 from "../assets/shivam/review1.png";
import img3 from "../assets/shivam/room.png";
import img4 from "../assets/shivam/review2.png";
import img5 from "../assets/shivam/review3.png";


export default function Living() {
  const images = [img1, img2, img3, img4, img5];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-black w-full my-15 border-y border-white text-white">
      <div className="relative bg-[#4D4D4D] md:mx-5 lg:mx-10 border border-white">
        <div className="flex items-center justify-between px-6 md:px-10 lg:pr-26 lg:pl-20 py-3 border-b border-white md:-mx-5 lg:-mx-10">
          <h2 className="text-lg md:text-2xl lg:text-3xl font-semibold tracking-wide">
            A HIGHER STANDARD OF CITY LIVING
          </h2>

          <button className="border border-white rounded-full px-3 py-2 md:text-sm text-xs hover:bg-white hover:text-black transition cursor-pointer">
            Prime Location →
          </button>
        </div>

        <div className="grid md:grid-cols-2 mb-10">
          <div className="p-5 lg:p-10">
            <h3 className="text-xl lg:text-2xl font-semibold mb-5">
              Residences and penthouses for the <br /> discerning and curious
            </h3>

            <p className="text-[#CBCBCB] leading-relaxed mb-6 text-base">
              Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus
              Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero,
              written in 45 BC. This book is a treatise on the theory of ethics,
              Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus
              Bonorum.
            </p>

            <button className="border border-white rounded-full px-6 py-2 text-sm hover:bg-white hover:text-black transition cursor-pointer">
              View Floor Plan →
            </button>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="relative border border-white p-10">
              <div className="absolute left-10 top-0 bottom-0 w-px bg-white"></div>
              <div className="absolute right-10 top-0 bottom-0 w-px bg-white"></div>
              <div className="absolute left-0 right-0 top-10 h-px bg-white"></div>
              <div className="absolute left-0 right-0 bottom-10 h-px bg-white"></div>

              <img
                src={images[index]}
                alt=""
                className="w-90 h-75 object-cover transition-opacity duration-700"
              />

              <div className="absolute left-1/2 bottom-2 -translate-x-1/2 bg-[#D9D9D9] rounded-full px-2.5 py-2 flex gap-1">
                {images.map((_, i) => (
                  <span
                    key={i}
                    onClick={() => setIndex(i)}
                    className={`w-2 h-2 rounded-full cursor-pointer transition ${
                      i === index ? "bg-black scale-110" : "bg-black/40"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="absolute md:-left-5 lg:-left-10 md:-right-5 lg:-right-10 bottom-10 h-px bg-white"></div>
      </div>
    </section>
  );
}
