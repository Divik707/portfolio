import Header from "./componnets/Header";
import HeroSection from "./componnets/Hero";
import Images from "./componnets/Images"
import Footer from "./componnets/Footer";
import AboutMeSection from "./componnets/AdditionHero";

export default function Home() {
  return (
    <div className="bg-neutral-50 h-screen selection:text-neutral-500 selection:bg-neutral-200">
      <Header />
      <div className="">
      <HeroSection />
      </div>
      <Images />
      <AboutMeSection />
      <Footer />
    </div>
  );
}
