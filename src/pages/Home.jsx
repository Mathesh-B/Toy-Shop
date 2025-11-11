import React from "react";
import Navbar from "../components/Navbar";
import TrendingProducts from "../components/TrendingProducts";
import Footer from "../components/Footer";
import HeroSlider from "../components/HeroSlider";
import ToyCategories from "../components/ToyCategories";

const Home = () => {
  return (
    <div className="bg-yellow-50">
      <Navbar />
      <main className="pt-16">
        <HeroSlider />
        <ToyCategories />
        <TrendingProducts />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
