import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import PopularEvents from "../components/PopularEvents";
import Locations from "../components/Locations";
import Footer from "../components/Footer";
import MapSection from "../components/MapSection";

const Home = () => {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <PopularEvents />
        <Locations />
        <MapSection />
        <Footer />
      </main>
    </div>
  );
};

export default Home;
