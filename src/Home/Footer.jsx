import wass from "../assets/shivam/wass-logo.png";
import icon1 from "../assets/shivam/no-smoking.png";
import icon2 from "../assets/shivam/equal-housing.png";
import icon3 from "../assets/shivam/pet.png";
import icon4 from "../assets/shivam/wheel-chair.png";
import fb from "../assets/shivam/facebook.png";
import ig from "../assets/shivam/instagram.png";
import x from "../assets/shivam/x.png";

export default function Footer() {
  const menus = [1, 2, 3, 4];

  return (
    <footer className="bg-black w-full text-white border-t border-white">
      <div className="md:mx-5 lg:mx-10 bg-[#4D4D4D] border-x border-white ">
        <div className="relative mx-0 md:mx-20 lg:mx-30 border-x border-white">

          <div className="border-b border-white md:-mx-25 lg:-mx-40 ">
            <h2 className="text-center py-6 text-xl md:text-2xl lg:text-3xl font-semibold">
              There are `Lorem Ipsum available, but the majority
            </h2>
          </div>

          <div className="flex flex-col md:flex-row md:justify-between items-center md:items-start text-center md:text-left">
            {menus.map((i) => (
              <div
                key={i}
                className="py-6 md:py-10 px-5 flex flex-col items-center md:items-start"
              >
                <h4 className="font-bold mb-3 md:mb-5">About KDR</h4>

                <ul className="space-y-2 text-sm ml-2">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                    Menu 1
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                    Menu 1
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                    Menu 1
                  </li>
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-white md:-mx-25 lg:-mx-40"></div>

          <div className="flex flex-col md:flex-row items-center md:justify-between gap-6 px-5 py-1 text-center md:text-left">
            <div className="flex gap-2 justify-center">
              <img src={icon1} className="h-6" />
              <img src={icon2} className="h-6" />
              <img src={icon3} className="h-6" />
              <img src={icon4} className="h-6" />
            </div>

            <div className="flex gap-2 items-center justify-center">
              <img src={fb} className="h-7 w-7" />
              <img src={ig} className="h-7 w-7" />
              <img src={x} className="h-7 w-7" />
            </div>

            <div className="flex flex-col items-center leading-tight">
              <span className="text-xs opacity-70">Designed by</span>
              <a
                href="https://webappssoft.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer hover:opacity-70 transition"
              >
                <img src={wass} className="h-6" />
              </a>
            </div>
          </div>

          <div className="border-b border-white md:-mx-25 lg:-mx-40"></div>

          <div>
            <p className="text-center text-xs font-semibold py-4 text-gray-300">
              © Copyright 2026 KDR Group. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
