import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';



// import ScrollToTopButton from "./components/ScrollButton";
import Navbar from './components/Navbar';
import Footer2 from './Home/Footer';
import Menu from './components/Menu';
import Homepage from './pages/Homepage';
import Amenities from "./pages/Amenities";
import Floorplans from "./pages/Floorplans";
import Footer1 from "./Home/Contact";
import Gallery from './pages/GalleryPage';
import Contact from './pages/ContactUs';


function App() {

   const [isMenuOpen, setIsMenuOpen] = useState(false);


  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar isMenuOpen={isMenuOpen} toggleMenu={toggleMenu} />

        <AnimatePresence>
          {isMenuOpen && <Menu toggleMenu={toggleMenu} key="menu" />}
        </AnimatePresence>

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/Amenities" element={<Amenities />} />
            <Route path="/Floor-plans" element={<Floorplans />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/" element={<Contact />} />
          </Routes>
        </main>
        {/* <ScrollToTopButton /> */}
        <Footer1 />
        <Footer2 />
      </div>
    </Router>
  );
}

export default App;