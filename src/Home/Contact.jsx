import man from "../assets/shivam/man.png";
import woman from "../assets/shivam/woman.png";


export default function Contact() {
  return (
    <section className="bg-black w-full mb-15 border-y border-white text-white">
      <div className="bg-[#4D4D4D] md:mx-5 lg:mx-10 border border-white relative">
        <div className="relative text-center py-4 border-b border-white md:-mx-5 lg:-mx-10">
          <h2 className="text-lg md:text-2xl lg:text-3xl font-semibold">
            Built for the modern Family to Leaving
          </h2>
        </div>

        <div className="relative md:mx-20 lg:mx-30">
          <div className="hidden md:block absolute left-0 top-0 bottom-0 w-px bg-white"></div>
          <div className="hidden md:block absolute right-0 top-0 bottom-0 w-px bg-white"></div>

          <div className="grid md:grid-cols-2 items-center">
            <div className="px-5 md:pl-2 lg:pl-4 md:py-10">
              <h3 className="text-base lg:text-lg mb-4 font-semibold">
                Residences and penthouses for the
                <br />
                discerning and curious
              </h3>

              <p className="leading-relaxed mb-10 text-xs md:text-sm ">
                Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de
                Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by
                Cicero, written in 45 BC. This book is a treatise on the theory
                of ethics,
              </p>

              <button className=" mb-5 border border-white rounded-full px-6 py-2 text-xs md:text-sm hover:bg-white hover:text-black cursor-pointer transition">
                Contact us →
              </button>
            </div>

            <div className="flex justify-center items-end pb-10.5">
              <div className="relative flex items-end">
                <img
                  src={woman}
                  className="h-70 lg:h-80 md:top-4.5 lg:top-0 -right-12 md:-right-8 lg:-right-13 object-contain relative z-10"
                  alt=""
                />

                <img
                  src={man}
                  className="h-70 md:top-4.5 lg:top-0 lg:h-80 object-contain absolute -left-12 md:-left-14 z-20"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute left-0 right-0 md:-left-5 lg:-left-10 md:-right-5 lg:-right-10 bottom-10 h-px bg-white"></div>
      </div>
    </section>
  );
}
