import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";


// Components
import SneakerNavbar from "./components/Navbar";
import HeroSection from "./components/Carousel";
import TrendingSlider from "./components/TrendingSlider";
import NewCollectionSection from "./components/NewCollectionSection";
import SneakerTechnology from "./components/SneakerTechnology";
import WhyChooseUs from "./components/WhyChooseUs";
import LatestBlog from "./components/LatestBlog";
import Footer from "./components/Footer";
import MenFootwear from "./footwears/MenFootwear";
import WomenFootwear from "./footwears/WomenFootwear";
import Login from "./Login/Login";
import Registration from "./Login/Registration";
import AboutUs from "./components/AboutUs";
import Contact from "./components/Contact";
import CartPage from "./components/CartPage";

// Product images
import shoe2 from "./assets/shoe2.jpg";
import shoe3 from "./assets/shoe3.jpeg";
import shoe4 from "./assets/shoe4.webp";
import shoe5 from "./assets/shoe5.webp";
import shoe6 from "./assets/shoe6.jpeg";
import shoe13 from "./assets/shoe13.jpg";
import shoe7 from "./assets/shoe7.jpg";

function App() {
  const products = [
    { id: 1, title: "Nike Running Shoe", price: 349, reviews: "11.4k", image: shoe2 },
    { id: 2, title: "Nike Shoe Airmax", price: 349, reviews: "11.4k", image: shoe3 },
    { id: 3, title: "Jordan Sneaker", price: 349, reviews: "11.4k", image: shoe4 },
    { id: 4, title: "Fit Elent Mozen", price: 349, reviews: "13.1k", image: shoe5 },
    { id: 5, title: "Fit Pro Shoe", price: 349, reviews: "9.9k", image: shoe6 },
    { id: 6, title: "Fit Pro Shoe", price: 349, reviews: "9.9k", image: shoe13 },
    { id: 7, title: "Fit Pro Shoe", price: 349, reviews: "9.9k", image: shoe7 },
  ];

  return (
  
      <Router>
        <SneakerNavbar />
        <Routes>
          {/* Home Route */}
          <Route
            path="/"
            element={
              <>
                <HeroSection />
                <TrendingSlider products={products} />
                <NewCollectionSection />
                <SneakerTechnology />
                <WhyChooseUs />
                <LatestBlog />
                <Footer />
              </>
            }
          />

          {/* Men Footwear */}
          <Route path="/men-footwear" element={<MenFootwear />} />

          {/* Women Footwear */}
          <Route path="/women-footwear" element={<WomenFootwear />} />

          {/* Login & Register */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Registration />} />

          {/* About Us */}
          <Route path="/about" element={<AboutUs />} />

          {/* Blog */}
          <Route path="/blog" element={<LatestBlog />} />

          {/* Contact */}
          <Route path="/contact" element={<Contact />} />

          {/* Cart */}
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </Router>
  );
}

export default App;
