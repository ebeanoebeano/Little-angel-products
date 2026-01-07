import BestSellers from "@/components/BestSellers";
import Categories from "@/components/Categories";
import CategoryFetcher from "@/components/CategoryFetcher";
import FeaturedProducts from "@/components/FeaturedProducts";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import ProductGridSection from "@/components/ProductGridSection";
import SeasonalPromoBanner from "@/components/SeasonalPromoBanner";
import SkincareSlider from "@/components/SkinCareSlider";
import useScrollToTop from "@/components/useScrollToTop";

export default function Home() {
  useScrollToTop();
  return (
    <>
      <Navbar />
      <div className="overflow-x-hidden bg-gray-50">
        <Hero />
        <Categories />
        <FeaturedProducts />
        <ProductGridSection />
        <BestSellers />
        {/* <CategoryFetcher /> */}
        <SeasonalPromoBanner />
        <SkincareSlider />
        <Footer />
      </div>
    </>
  );
}
