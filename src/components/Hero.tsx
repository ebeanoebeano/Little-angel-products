import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  ChevronRight,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import slide1 from "../assets/img/slide1.jpg";
import slide2 from "../assets/img/slide2.jpg";
import slide3 from "../assets/img/slide3.jpg";
import { dummyCategories } from "@/data/data";

// Cosmetics-focused hero slides with real high-quality beauty images
const slides = [
  {
    id: 1,
    title: "Holiday Glow Collection",
    subtitle: "Radiate this season with luminous beauty",
    image: slide1,
    cta: "Shop Makeup",
  },
  {
    id: 2,
    title: "Luxury Skincare Ritual",
    subtitle: "Transform your skin with premium formulas",
    image: slide2,
    cta: "Discover Skincare",
  },
  {
    id: 3,
    title: "Signature Fragrances",
    subtitle: "Find your scent, define your aura",
    image: slide3,
    cta: "Explore Perfumes",
  },
  {
    id: 4,
    title: "Festive Makeup Looks",
    subtitle: "Bold lips, dramatic eyes, endless sparkle",
    image: slide1,
    cta: "Get the Look",
  },
];

export default function Hero() {
  const [hoveskyCategory, setHoveskyCategory] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative w-full h-[53vh] md:h-[72vh] bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black flex overflow-hidden md:mx-10"
    >
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),transparent_50%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_48%,rgba(255,255,255,0.1)_50%,transparent_52%)] bg-[length:20px_20px]" />
      </div>

      {/* Categories Section */}
      <motion.div
        initial={{ x: -300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="w-64 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl shadow-2xl z-20 hidden lg:block border-r border-gray-200/20 dark:border-gray-700/20"
      >
        <div className="p-6">
          {/* Header with animated icon */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex items-center gap-3 mb-6"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="p-2 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl"
            >
              <Sparkles className="w-5 h-5 text-white" />
            </motion.div>
            <h2 className="text-lg font-bold bg-gradient-to-r from-sky-600 to-blue-600 dark:from-sky-400 dark:to-blue-400 bg-clip-text text-transparent">
              Shop by Category
            </h2>
          </motion.div>

          <ul className="space-y-2">
            {dummyCategories.map((category, index) => {
              const color = "from-sky-500 to-blue-600";
              return (
                <motion.li
                  key={category.id}
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="relative group"
                  onMouseEnter={() =>
                    setHoveskyCategory(category.attributes.name)
                  }
                  onMouseLeave={() => setHoveskyCategory(null)}
                >
                  <Link to={`/category/${category.id}`}>
                    <motion.div
                      whileHover={{ scale: 1.02, x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center justify-between px-4 py-3 text-gray-700 dark:text-gray-200 hover:text-white rounded-xl cursor-pointer transition-all duration-300 group-hover:shadow-lg relative overflow-hidden"
                    >
                      {/* Animated gradient background */}
                      <motion.div
                        initial={{ x: "-100%" }}
                        whileHover={{ x: 0 }}
                        transition={{ duration: 0.3 }}
                        className={`absolute inset-0 bg-gradient-to-r ${color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                      />

                      <div className="flex items-center gap-3 relative z-10">
                        <motion.div
                          whileHover={{ rotate: 12, scale: 1.1 }}
                          className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg group-hover:bg-white/20 transition-colors duration-300"
                        >
                          <Sparkles className="w-4 h-4" />
                        </motion.div>
                        <span className="font-medium">
                          {category.attributes.name}
                        </span>
                      </div>

                      <motion.div
                        whileHover={{ x: 4 }}
                        className="relative z-10"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </motion.div>
                    </motion.div>
                  </Link>

                  {/* Product count on hover */}
                  <AnimatePresence>
                    {hoveskyCategory === category.attributes.name && (
                      <motion.div
                        initial={{ opacity: 0, x: -10, scale: 0.95 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute left-full top-0 w-56 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl shadow-2xl rounded-2xl p-4 z-30 border border-gray-200/20 dark:border-gray-700/20 ml-2"
                      >
                        <motion.div
                          initial={{ y: -10, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ duration: 0.2, delay: 0.1 }}
                          className="flex items-center gap-2"
                        >
                          <TrendingUp className="w-4 h-4 text-sky-500" />
                          <div>
                            <span className="text-sm font-semibold text-gray-600 dark:text-gray-300">
                              {category.attributes.name}
                            </span>
                            <p className="text-xs text-muted-foreground">
                              {category.attributes.products_count} products
                              available
                            </p>
                          </div>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </ul>

          {/* Promotional banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-8 p-4 bg-gradient-to-br from-sky-500 via-rose-500 to-blue-600 rounded-2xl text-white relative overflow-hidden"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute -top-2 -right-2 w-12 h-12 bg-white/10 rounded-full"
            />
            <div className="relative z-10">
              <p className="text-sm font-semibold mb-1">Limited Time</p>
              <p className="text-xs opacity-90">Up to 50% OFF Beauty</p>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Slider Section */}
      <div className="flex-1 relative">
        <Swiper
          modules={[Navigation, Autoplay]}
          navigation={{
            prevEl: ".swiper-prev",
            nextEl: ".swiper-next",
          }}
          autoplay={{
            delay: 7000,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
          }}
          onSlideChange={(swiper) => setCurrentSlide(swiper.activeIndex)}
          loop
          speed={1200}
          className="h-full w-[95vw] md:w-[70vw]"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="relative h-full w-[95vw] md:w-[70vw] group">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="z-0 w-[95vw] md:w-[70vw] h-full object-cover transition-transform duration-[7s]"
                />

                {/* Enhanced gradient overlay */}
                <div className="absolute inset-0 bg-black opacity-10" />

                {/* Animated particles */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{
                        x: Math.random() * window.innerWidth,
                        y: Math.random() * window.innerHeight,
                        opacity: 0,
                      }}
                      animate={{
                        x: Math.random() * window.innerWidth,
                        y: Math.random() * window.innerHeight,
                        opacity: [0, 0.3, 0],
                      }}
                      transition={{
                        duration: 8 + Math.random() * 4,
                        repeat: Infinity,
                        delay: i * 1.2,
                      }}
                      className="absolute w-1 h-1 bg-white/40 rounded-full"
                    />
                  ))}
                </div>

                {/* Content */}
                <div className="relative z-10 flex flex-col items-start justify-center h-full px-6 sm:px-12 md:px-16 lg:px-24 xl:px-32 2xl:px-48 max-w-6xl">
                  <motion.div
                    key={slide.id}
                    initial={{ opacity: 0, y: 60, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: 1,
                      delay: 0.3,
                      ease: [0.25, 0.4, 0.25, 1],
                    }}
                    className="space-y-6 md:space-y-8"
                  >
                    {/* Animated badge */}
                    <motion.div
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.5 }}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20"
                    >
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-2 h-2 bg-sky-400 rounded-full"
                      />
                      <span className="text-sm font-medium text-white/90">
                        New Season
                      </span>
                    </motion.div>

                    <motion.h1
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.6 }}
                      className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[0.9] tracking-tight"
                    >
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                        className="block bg-gradient-to-r from-white via-sky-100 to-gray-200 bg-clip-text text-transparent"
                      >
                        {slide.title}
                      </motion.span>
                    </motion.h1>

                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.9 }}
                      className="text-xl sm:text-2xl md:text-3xl text-gray-100 max-w-3xl font-light leading-relaxed"
                    >
                      {slide.subtitle}
                    </motion.p>

                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 1.1 }}
                      className="flex flex-col sm:flex-row gap-4"
                    >
                      <Link to="/products">
                        <motion.button
                          whileHover={{
                            scale: 1.05,
                            boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                          }}
                          whileTap={{ scale: 0.95 }}
                          className="group flex items-center gap-3 px-8 py-4 bg-white text-black font-semibold rounded-2xl hover:bg-gray-50 transition-all duration-300 shadow-xl"
                        >
                          <motion.div
                            whileHover={{ rotate: 12 }}
                            transition={{ duration: 0.2 }}
                          >
                            <ShoppingBag className="w-5 h-5" />
                          </motion.div>
                          <span>{slide.cta}</span>
                          <motion.div
                            whileHover={{ x: 4 }}
                            transition={{ duration: 0.2 }}
                          >
                            <ChevronRight className="w-5 h-5" />
                          </motion.div>
                        </motion.button>
                      </Link>

                      <Link to="/about">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center justify-center px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-2xl hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
                        >
                          Learn More
                        </motion.button>
                      </Link>
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            </SwiperSlide>
          ))}

          {/* Navigation & Pagination (unchanged) */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute top-1/2 left-6 z-30 -translate-y-1/2 cursor-pointer swiper-prev hidden sm:block"
          >
            <div className="p-4 rounded-2xl bg-white/20 hover:bg-white/30 backdrop-blur-xl border border-white/20 transition-all duration-300 shadow-2xl">
              <ArrowLeft className="text-white w-6 h-6" />
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute top-1/2 right-6 z-30 -translate-y-1/2 cursor-pointer swiper-next hidden sm:block"
          >
            <div className="p-4 rounded-2xl bg-white/20 hover:bg-white/30 backdrop-blur-xl border border-white/20 transition-all duration-300 shadow-2xl">
              <ArrowRight className="text-white w-6 h-6" />
            </div>
          </motion.div>

          <div className="absolute bottom-8 left-1/2 z-30 -translate-x-1/2 flex items-center gap-3 px-6 py-3 bg-black/20 backdrop-blur-xl rounded-full border border-white/10">
            {slides.map((_, index) => (
              <motion.div
                key={index}
                className={`relative cursor-pointer transition-all duration-300 ${
                  currentSlide === index
                    ? "w-8 h-3 bg-white rounded-full"
                    : "w-3 h-3 bg-white/50 hover:bg-white/70 rounded-full"
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                {currentSlide === index && (
                  <motion.div
                    layoutId="activeSlide"
                    className="absolute inset-0 bg-gradient-to-r from-sky-400 to-blue-500 rounded-full"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </Swiper>

        {/* Mobile menu trigger */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="lg:hidden absolute top-6 left-6 z-30 p-3 bg-white/20 hover:bg-white/30 backdrop-blur-xl rounded-xl border border-white/20"
        >
          <div className="w-5 h-5 flex flex-col gap-1">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="h-0.5 bg-white rounded-full"
                initial={{ width: "100%" }}
                animate={{ width: i === 1 ? "80%" : "100%" }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
              />
            ))}
          </div>
        </motion.button>
      </div>
    </motion.section>
  );
}
