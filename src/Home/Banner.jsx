import { useState, useEffect } from "react";
import img1 from "../assets/shivam/banner.png";
import img2 from "../assets/shivam/banner2.png";
import img3 from "../assets/shivam/banner.png";
import img4 from "../assets/shivam/banner2.png";
import img5 from "../assets/shivam/small-banner.png";


export default function Banner() {
  const images = [img1, img2, img3, img4, img5];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section className="w-full bg-black border-y border-white">
      <div className="border-r border-white md:mr-5 lg:mr-10">
        <div className="border-l border-white md:ml-5 lg:ml-10">
          <div className="relative h-[75vh] md:h-[85vh] lg:h-[95vh] overflow-hidden">
            <img
              src={images[index]}
              alt="banner"
              className="absolute inset-0 w-full h-full object-cover transition duration-700"
            />

            <div className="absolute inset-0 bg-black/20"></div>

            <div className="relative z-10 flex flex-col items-center justify-end text-center h-full pb-18 px-4">
              <h1 className="text-white font-semibold text-xl md:text-3xl lg:text-4xl leading-tight max-w-4xl">
                Built for the modern Family to Living
              </h1>

              <p className="text-white mt-3 text-sm md:text-base lg:text-xl max-w-xl">
                Residences and penthouses for the
                <br />
                discerning and curious
              </p>

              <a
                href="#"
                className="mt-2 text-white text-xs md:text-sm underline underline-offset-4 hover:text-gray-300 transition"
              >
                Near the best in USA
              </a>

              <div className="absolute bottom-5 p-2 rounded-2xl bg-white/80 flex gap-1">
                {images.map((_, i) => (
                  <span
                    key={i}
                    onClick={() => setIndex(i)}
                    className={`w-2 h-2 rounded-full cursor-pointer transition ${
                      index === i ? "bg-black" : "bg-black/20"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}