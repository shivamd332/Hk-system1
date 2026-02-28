export default function Couple() {
  const items = [
    "🌟 Built for Startups 🌟",
    "Built for Couple 🌟",
    "Built for Couple 🌟",
    "Built for Couple 🌟",
  ];

  return (
    <section className="bg-black w-full border-y border-white my-15">
      <div className=" border border-white overflow-hidden bg-black md:mx-5 lg:mx-10">
        <div className="relative">
          <div className="flex w-max animate-marquee whitespace-nowrap py-6 bg-linear-to-r from-[#1f1f1f] via-[#4d4d4d] to-[#1f1f1f]">

            {[...items, ...items].map((text, i) => (
              <span
                key={i}
                className="mx-10 text-gray-300 text-lg md:text-xl font-semibold"
              >
                {text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
