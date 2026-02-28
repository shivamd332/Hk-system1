import img1 from "../assets/shivam/floor1.png";
import img2 from "../assets/shivam/floor2.png";
import img3 from "../assets/shivam/floor3.png";
import img4 from "../assets/shivam/floor4.png";
import img5 from "../assets/shivam/floor4.png";
import img6 from "../assets/shivam/floor4.png";

export default function Floor() {
  const plans = [
    { img: img1 },
    { img: img2 },
    { img: img3 },
    { img: img4 },
    { img: img5 },
    { img: img6 },
  ];

  return (
    <section className="w-full my-15 border-y border-white">
      <div className="md:mx-5 lg:mx-10 bg-[#4D4D4D] border border-white">

        <div className="flex items-center justify-between px-5 md:px-10 py-3 ">
          <h2 className="text-white text-xl md:text-2xl lg:text-3xl font-semibold">
            Floor Plans
          </h2>
          <button className="text-white text-sm border border-white px-5 py-2 rounded-full hover:bg-white hover:text-black transition cursor-pointer">
            Rent Calculator →
          </button>
        </div>

        <div className="border-b border-white md:-mx-5 lg:-mx-10 "></div>

        <div className="md:mx-5 lg:mx-10 border-x border-white">

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-11 p-5">
            {plans.map((plan, i) => (
              <div key={i} className="">

                <div className="hidden sm:block lg:hidden absolute top-0 bottom-0 left-1/2 w-px bg-white"></div>
                <div className="hidden lg:block absolute top-0 bottom-0 left-1/3 w-px bg-white"></div>
                <div className="hidden lg:block absolute top-0 bottom-0 left-2/3 w-px bg-white"></div>

                <div className="border border-white ">
                  <div className="border border-white">
                    <img
                      src={plan.img}
                      alt="plan"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="mt-4 px-2 pb-4 text-white">
                    <h3 className="font-semibold text-sm md:text-base">
                      CA1 Studio Apt.
                    </h3>
                    <p className="text-xs text-gray-300">bath 600 sq. ft.</p>

                    <div className="flex items-center justify-between mt-3 ">
                      <span className="border border-white rounded-full px-2 py-1 text-xs cursor-pointer hover:bg-white hover:text-black transition">
                        💰 $1,454.35 /mo*
                      </span>
                      <span className="border border-white rounded-full px-2 py-1 text-xs cursor-pointer hover:bg-white hover:text-black transition">
                        Only 3 Left 🔥
                      </span>
                    </div>

                    <p className="text-xs mt-3 text-center">
                      15 months $1,344 &nbsp; Base Rent
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="border-b border-white md:-mx-5 lg:-mx-10 mb-15 "></div>
      </div>
    </section>
  );
}
