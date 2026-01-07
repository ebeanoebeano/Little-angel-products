import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Link } from "react-router-dom";
import babyDiapersImg from "../assets/img/products/diaper1.jpg";
import babyWipesImg from "../assets/img/products/wipes1.jpg";
import toddlerPullupsImg from "../assets/img/products/pullup1.jpg";
import adultDiapersImg from "../assets/img/products/adultDiaper1.jpg";
import adultPullupsImg from "../assets/img/products/adultDiaper2.jpg";

const dummyCategories = [
  {
    id: "baby-diapers",
    name: "Baby Diapers",
    productCount: 6,
    imageUrl: babyDiapersImg,
  },
  {
    id: "baby-wipes",
    name: "Baby Wipes",
    productCount: 5,
    imageUrl: babyWipesImg,
  },
  {
    id: "toddler-pull-ups",
    name: "Toddler Pull-Ups",
    productCount: 4,
    imageUrl: toddlerPullupsImg,
  },
  {
    id: "adult-diapers",
    name: "Adult Diapers",
    productCount: 3,
    imageUrl: adultDiapersImg,
  },
  {
    id: "adult-pull-ups",
    name: "Adult Pull-Ups",
    productCount: 2,
    imageUrl: adultPullupsImg,
  },
];

export default function Categories() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.15,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    },
  };

  const cardHoverVariants = {
    rest: { scale: 1, y: 0 },
    hover: {
      scale: 1.05,
      y: -10,
      transition: {
        duration: 0.4,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    },
  };

  const overlayVariants = {
    rest: { opacity: 0.4 },
    hover: { opacity: 0.6 },
  };

  const contentVariants = {
    rest: { y: 20, opacity: 0.8 },
    hover: { y: 0, opacity: 1 },
  };

  return (
    <section className="py-8 bg-gradient-to-br from-white via-white to-white dark:from-dark-surface dark:via-dark-surface dark:to-dark-elevated relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-sky-100 to-purple-100 dark:from-sky-900/20 dark:to-purple-900/20 rounded-full opacity-50"
          animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-pink-100 to-rose-100 dark:from-pink-900/20 dark:to-rose-900/20 rounded-full opacity-30"
          animate={{ scale: [1.2, 1, 1.2], rotate: [360, 180, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
        ref={ref}
      >
        {/* Categories Heading - Top Left */}
        <div className="mb-8">
          <h2 className="text-lg font-normal md:text-2xl text-gray-900 dark:text-white">
            Categories
          </h2>
        </div>

        {/* Categories Slider */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={3}
            breakpoints={{
              640: { slidesPerView: 4 },
              768: { slidesPerView: 5 },
              1024: { slidesPerView: 6 },
              1280: { slidesPerView: 7 },
            }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            loop={true}
            className="mySwiper"
          >
            {dummyCategories.map((cat, index) => (
              <SwiperSlide key={cat.id}>
                <motion.div variants={itemVariants} custom={index}>
                  <motion.div
                    variants={cardHoverVariants}
                    initial="rest"
                    whileHover="hover"
                    whileTap={{ scale: 0.98 }}
                    className="relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-500 cursor-pointer group bg-white dark:bg-dark-elevated"
                  >
                    <Link to={`/category/${cat.id}`} className="block">
                      {/* Image */}
                      <div className="aspect-square overflow-hidden">
                        <motion.img
                          src={cat.imageUrl}
                          alt={cat.name}
                          className="w-full h-full object-cover"
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.6 }}
                        />
                      </div>

                      {/* Gradient Overlay */}
                      <motion.div
                        variants={overlayVariants}
                        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                      />

                      {/* Content Overlay */}
                      <motion.div
                        variants={contentVariants}
                        className="absolute bottom-0 left-0 right-0 p-6 text-white bg-black/15 h-[100%] w-full"
                      >
                        <h3 className="text-xl md:text-2xl font-bold mb-1 text-white">
                          {cat.name}
                        </h3>
                        <p className="text-white/80 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          {cat.productCount} products
                        </p>

                        {/* Arrow */}
                        <motion.div
                          className="mt-4 flex items-center justify-end"
                          whileHover={{ x: 8 }}
                        >
                          <ArrowRight className="w-5 h-5" />
                        </motion.div>
                      </motion.div>
                    </Link>
                  </motion.div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        {/* Optional CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-12"
        >
          <Link to="/categories">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-3 px-8 py-3 md:py-4 bg-gradient-to-r from-sky-500 to-sky-600 text-white font-bold rounded-full shadow-lg"
            >
              <span>View All Categories</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
