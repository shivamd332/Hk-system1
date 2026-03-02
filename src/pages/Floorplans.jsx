import FloorBanner from "../Floorplans/FloorBanner";
import Introducing from "../Floorplans/Introducing";
import Floor from "../Floorplans/Floor";
import Notice from "../Floorplans/Notice";
import Couple from "../Home/Couple";


export default function Floorplans() {
  return (
    <>
      <FloorBanner />
      <Introducing />
      <Floor/>
      <Notice />
      <Couple />
    </>
  );
}
