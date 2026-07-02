import { BestSellers } from "./components/BestSellers";
import { BeautyTips } from "./components/BeautyTips";
import { Categories } from "./components/Categories";
import { CollectionBanner } from "./components/CollectionBanner";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { InstagramGallery } from "./components/InstagramGallery";
import { Navbar } from "./components/Navbar";
import { Newsletter } from "./components/Newsletter";
import { Reviews } from "./components/Reviews";
import { WhyChooseUs } from "./components/WhyChooseUs";

export default function App() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-porcelain text-ink">
      <Navbar />
      <Hero />
      <Categories />
      <BestSellers />
      <WhyChooseUs />
      <CollectionBanner />
      <Reviews />
      <BeautyTips />
      <InstagramGallery />
      <Newsletter />
      <Footer />
    </main>
  );
}
