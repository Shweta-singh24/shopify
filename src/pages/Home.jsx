import HeroSection from "../components/home/HeroSection";
import FeaturedCollections from "../components/home/FeaturedCollections";
import BestSellers from "../components/home/BestSellers";
import Benefits from "../components/home/Benefits";
import Testimonials from "../components/home/Testimonials";
import Newsletter from "../components/home/Newsletter";

const Home = () => {
  return (
    <>
      <HeroSection />
      <FeaturedCollections />
      <BestSellers />
      <Benefits />
      <Testimonials />
      <Newsletter />
    </>
  );
};

export default Home;