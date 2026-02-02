import HeroSection from "@/components/sections/HeroSection";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import VisiMisiSection from "@/components/sections/VisiMisiSection";
import ProductSection from "@/components/sections/ProductSection";
import LocationSection from "@/components/sections/LocationSection";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "gsap/src/SplitText";

const Page = () => {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  
  return (
    <div>
      <Navbar />  
      <HeroSection />
      <VisiMisiSection />
      <ProductSection />
      <LocationSection />
      <Footer />
    </div>
  );
}

export default Page;
