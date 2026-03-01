import Navbar from "@/components/store/Navbar";
import Footer from "@/components/store/Footer";
import CartDrawer from "@/components/store/CartDrawer";
import HeroSection from "@/components/store/HeroSection";
import WhyHaldiBliss from "@/components/store/WhyHaldiBliss";
import FeaturedProducts from "@/components/store/FeaturedProducts";
import Testimonials from "@/components/store/Testimonials";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <CartDrawer />
      <main>
        <HeroSection />
        <WhyHaldiBliss />
        <FeaturedProducts />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
