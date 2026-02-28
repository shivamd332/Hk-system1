export default function Notice() {
  return (
    <section className="w-full my-15 border-y border-white">
      <div className="md:mx-5 lg:mx-10 bg-[#4D4D4D] border border-white">
        <h2 className="text-white text-lg md:text-2xl lg:text-3xl font-bold text-center p-5 border border-white">
          Notice Total Monthly Leasing Price
        </h2>

        <div className="border-t border-white md:-mx-5 lg:-mx-10"></div>

        <div className="border-r border-white  mr-8 md:mr-20 lg:mr-30">
          <div className="border-l border-white ml-8 md:ml-20 lg:ml-30">
            <div className="max-w-3xl mx-auto text-center px-4">
              <p className="text-white pt-10 text-xs md:text-base leading-relaxed max-w-3xl mx-4">
                subject to application and/or lease terms. Prices and
                availability subject to change. Resident is responsible for
                damages beyond ordinary wear and tear. Resident may need to
                maintain insurance and to activate and maintain utility
                services, including but not limited to electricity, water, gas,
                and internet, per the lease. Additional fees may apply as
                detailed in the application and/or lease agreement, which can be
                requested prior to applying.
                <span className="block mt-6">
                  Floor plans are artist’s rendering. All dimensions are
                  approximate. Actual product and specifications may vary in
                  dimension or detail. Not all features are available in every
                  rental home. Please see a representative for details.
                </span>
              </p>
            </div>
            <div className="border-b border-white -mx-8 md:-mx-25 lg:-mx-40 mt-15"></div>

            <div className="pb-13"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
