import Navbar from "../Home/Navbar";
import Banner from "../Home/Banner";
import Reviews from "../Home/Reviews";
import Check from "../Home/Check";
import Trusted from "../Home/Trusted";
import Couple from "../Home/Couple";
import Floor from "../Home/Floor";
import Neighborhood from "../Home/Neighborhood";
import Living from "../Home/Living";
import Contact from "../Home/Contact";
import Footer from "../Home/Footer";

export default function Homepage() {
  return (
    <>
      {/* <Navbar /> */}
      <Banner />
      <Reviews />
      <Check />
      <Trusted />
      <Couple />
      <Floor />
      <Neighborhood />
      <Living />
      <Check />
      {/* <Contact />
      <Footer /> */}
    </>
  );
};

