import { useEffect, useState } from "react";
import img1 from "../assets/shivam/trust1.png";
import img2 from "../assets/shivam/trust2.png";
import img3 from "../assets/shivam/trust3.png";
import img4 from "../assets/shivam/trust4.png";
import img5 from "../assets/shivam/trust5.png";


export default function Trusted() {
  const [users, setUsers] = useState([img1, img2, img3, img4, img5]);
  const [count, setCount] = useState(1);

  useEffect(() => {
    let start = 1;
    const end = 150;
    const duration = 1200;
    const stepTime = duration / end;

    const timer = setInterval(() => {
      start++;
      setCount(start);
      if (start >= end) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setUsers((prev) => {
        const arr = [...prev];
        const first = arr.shift();
        arr.push(first);
        return arr;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-black w-full my-15 border-y border-white">
      <div className="md:mx-5 lg:mx-10 bg-[#4D4D4D] border border-white">
        <h2 className="text-white text-lg md:text-2xl lg:text-3xl font-bold text-center p-5 border border-white">
          Upgraded Address. Upgraded Life.
        </h2>

        <div className="border-t border-white md:-mx-5 lg:-mx-10"></div>

        <div className="border-r border-white mr-8 md:mr-20 lg:mr-30">
          <div className="border-l border-white ml-8 md:ml-20 lg:ml-30">
            <div className="max-w-3xl mx-auto text-center px-4">
              <p className="text-white pt-6 md:pt-10 text-base md:text-2xl">
                Find your apartment today. <br /> the discerning and curious
              </p>

              <p className="text-white mt-6 text-xs md:text-base leading-relaxed max-w-3xl mx-auto">
                Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de
                Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by
                Cicero, written in 45 BC. This book is a treatise on the theory
                of ethics, Lorem ipsum dolor sit amet..", comes from a line in
                section 1.10.32.Lorem ipsum dolor sit amet..", comes from a line
                in section 1.10.32.
              </p>
            </div>

            <div className="flex justify-center mt-8 px-2 overflow-hidden">
              {users.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt="user"
                  className="w-10 h-10 md:w-11 md:h-11 rounded-full border border-black -ml-4 first:ml-0 transition-all duration-500"
                />
              ))}
            </div>

            <div className="mt-2 pb-10 md:pb-10 text-[#C7C7C7] text-center text-sm md:text-lg">
              Trusted By {count}+ Families
              <div className="border-b bg-white -mx-8 md:-mx-25 lg:-mx-40 mt-8 md:mt-10"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
