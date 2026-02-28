import Navbar from "../Home/Navbar";
import AmenitiesBanner from "../Amenities/AmenitiesBanner";
import Feature from "../Amenities/Feature";
import Tab from "../Amenities/Tab";
import Corner from "../Amenities/Corner";
import Couple from "../Home/Couple";
import Contact from "../Home/Contact";
import Footer from "../Home/Footer";

export default function Amenities() {
  return (
    <>
      {/* <Navbar /> */}
      <AmenitiesBanner />
      <Feature />
      <Tab />
      <Corner />
      <Couple />
      {/* <Contact />
      <Footer /> */}
    </>
  );
}
