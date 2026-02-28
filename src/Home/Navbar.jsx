import logo from "../assets/shivam/logo.png";


export default function Navbar() {
  return (
    <nav className="mt-6 md:mt-8 lg:mt-12 w-full bg-black border-y border-[#F3F3F3]">
      <div className="border-r border-white md:mr-5 lg:mr-10 ">
        <div className="border-l border-white md:ml-5 lg:ml-10 ">
          <div className="mx-auto px-4 md:px-7 lg:px-9 py-4 md:py-4 lg:py-5 grid grid-cols-2 md:grid-cols-3 items-center">
            <div className="hidden cursor-pointer md:flex items-center gap-6 lg:gap-10 text-white text-xs md:text-sm">
              <a className="hover:text-blue-400 hover:underline underline-offset-6 decoration-2 hover:decoration-white transition">
                About Us
              </a>
              <a className="hover:text-blue-400 hover:underline underline-offset-6 decoration-2 hover:decoration-white transition">
                Properties
              </a>
            </div>

            <div className="flex justify-start md:justify-center">
              <img
                src={logo}
                alt="logo"
                className="h-8 md:h-9 lg:h-10 object-contain"
              />
            </div>

            <div className="flex items-center justify-end gap-2 md:gap-4 lg:gap-6">
              <button className="hidden md:block px-3 lg:px-4 py-1.5 lg:py-2 rounded-full border border-white text-white text-xs md:text-sm hover:bg-white hover:text-black cursor-pointer transition">
                Book a Tour
              </button>

              <div className="w-9 h-9 md:w-9 md:h-9 lg:w-10 lg:h-10 rounded-full border border-white flex items-center justify-center cursor-pointer hover:bg-white transition group">
                <div className="space-y-1">
                  <span className="block w-4 h-px bg-white group-hover:bg-black"></span>
                  <span className="block w-4 h-px bg-white group-hover:bg-black"></span>
                  <span className="block w-4 h-px bg-white group-hover:bg-black"></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
