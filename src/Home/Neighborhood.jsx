import mall from "../assets/shivam/mall.png";
import college from "../assets/shivam/college.png";
import flats from "../assets/shivam/flat.png";
import grocery from "../assets/shivam/grocery.png";


export default function Neighborhood() {
  const places = [
    {
      img: mall,
      title: "Shopping Mall",
      desc: "Reference site about Lorem Ipsum, giving information on its origins, as well as a random Lipsum generator.",
    },
    {
      img: college,
      title: "Colleges & Universities",
      desc: "Reference site about Lorem Ipsum, giving information on its origins, as well as a random Lipsum generator.",
    },
    {
      img: flats,
      title: "Flats For Rent",
      desc: "Reference site about Lorem Ipsum, giving information on its origins, as well as a random Lipsum generator.",
    },
    {
      img: grocery,
      title: "Grocery and Shopping",
      desc: "Reference site about Lorem Ipsum, giving information on its origins, as well as a random Lipsum generator.",
    },
  ];

  return (
    <section className="bg-black w-full my-15 border-y border-white ">
      <div className="bg-[#4D4D4D] text-white md:mx-5 lg:mx-10 border border-white">
        <div className="flex items-center justify-between px-6 md:px-16 py-2 border-b border-white md:-mx-5 lg:-mx-10">
          <h2 className="text-lg md:text-2xl lg:text-3xl font-semibold lg:ml-5">
            Neighborhood
          </h2>

          <button className="border border-white rounded-full md:mr-3 lg:mr-15 px-3 py-2 text-xs md:text-sm hover:bg-white hover:text-black transition cursor-pointer">
            View More →
          </button>
        </div>

        <div className="px-6 md:px-10 py-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {places.map((item, i) => (
              <div
                key={i}
                className="relative px-6 pt-5 pb-2 flex flex-col border border-white"
              >
                <div className="absolute left-0 lg:-top-10 bottom-0 w-px bg-white pointer-events-none"></div>
                <div className="absolute right-0 lg:-top-10 bottom-0 w-px bg-white pointer-events-none"></div>

                <img
                  src={item.img}
                  alt=""
                  className="border border-white mb-4 object-cover h-40 w-full"
                />

                <h3 className="font-bold text-lg lg:text-lg  mb-2">
                  {item.title}
                </h3>

                <p className="lg:text-base text-sm text-[#CBCBCB] leading-relaxed mb-6 grow">
                  {item.desc}
                </p>

                <div className="border-t border-white mb-2 -mx-6"></div>

                <button className="mx-auto border border-white rounded-full px-4 py-1 text-sm hover:bg-white hover:text-black transition w-fit cursor-pointer">
                  Get Direction →
                </button>
              </div>
            ))}
          </div>

          <div className="border-b bg-white md:-mx-15 lg:-mx-20"></div>
        </div>
      </div>
    </section>
  );
}
