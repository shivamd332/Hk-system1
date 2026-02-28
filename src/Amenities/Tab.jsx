export default function Tab() {
  const tabs = [
    "Corner Unit",
    "Courtyard View",
    "Large Balcony",
    "Pool View",
    "Washer & Dryer",
    "Tile Backsplash",
  ];

  return (
    <div className="my-15 w-full border-y border-white ">
      <div className="md:mx-5 lg:mx-10 border border-white bg-[#4D4D4D] py-3 px-4">
        <div className="flex flex-wrap md:flex-nowrap justify-center gap-2 md:gap-8 text-white text-sm ">
          {tabs.map((tab, index) => (
            <button
              key={index}
              className={`px-5 py-2 rounded-md transition border cursor-pointer
              ${
                index === 0
                  ? "border-white bg-transparent"
                  : "border-transparent hover:border-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
