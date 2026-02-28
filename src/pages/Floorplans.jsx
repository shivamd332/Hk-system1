import Navbar from "../Home/Navbar";
import FloorBanner from "../Floorplans/FloorBanner";
import Introducing from "../Floorplans/Introducing";
import Floor from "../Floorplans/Floor";
import Notice from "../Floorplans/Notice";
import Couple from "../Home/Couple";
import Contact from "../Home/Contact";
import Footer from "../Home/Footer";



export default function Floorplans() {
  return (
    <>
      {/* <Navbar /> */}
      <FloorBanner />
      <Introducing />
      <Floor/>
      <Notice />
      <Couple />
      {/* <Contact />
      <Footer /> */}
    </>
  );
}
