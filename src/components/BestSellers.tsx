import { motion } from "framer-motion";
import { ShoppingCart, Heart } from "lucide-react";
import { Link } from "react-router-dom";

// Import Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { products } from "@/data/data";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 15,
      duration: 0.6,
    },
  },
};

export default function BestSellers() {
  const bestSellerProducts = products.filter((product) => product.bestSeller);
  return (
    <section className="relative py-8 my-12 bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-dark-surface dark:via-dark-surface dark:to-dark-elevated overflow-hidden">
      <div className="relative md:px-5">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-10 px-4 md:px-10"
        >
          <h2 className="text-lg md:text-2xl font-normal text-gray-900 dark:text-white">
            Best Sellers
          </h2>
        </motion.div>

        {/* Swiper Slider */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="px-4 md:px-10"
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={2}
            breakpoints={{
              640: { slidesPerView: 3 },
              768: { slidesPerView: 4 },
              1024: { slidesPerView: 5 },
              1280: { slidesPerView: 6 },
            }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            loop={true}
            pagination={{ clickable: true }}
            className="bestsellers-swiper"
          >
            {bestSellerProducts.map((product) => (
              <SwiperSlide key={product.id}>
                <motion.div
                  variants={cardVariants}
                  whileHover={{
                    y: -12,
                    transition: {
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                    },
                  }}
                  className="group relative bg-white dark:bg-dark-elevated hover:shadow-2xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden transition-all duration-500"
                >
                  <Link to={`/product/${product.id}`} className="block">
                    {/* Best Seller Badge */}
                    <span className="absolute top-3 left-3 z-10 px-3 py-1 text-xs font-bold text-white bg-red-500 rounded-full shadow-md">
                      Best Seller
                    </span>

                    {/* Product Image */}
                    <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-100">
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="object-cover w-full h-full group-hover:scale-110 transition-all duration-700 ease-out"
                      />

                      {/* Optional Heart Icon on Hover */}
                      <motion.button
                        initial={{ opacity: 0 }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="absolute top-3 right-3 p-2.5 bg-white/90 dark:bg-dark-surface/90 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
                      >
                        <Heart className="w-5 h-5 text-gray-700 dark:text-gray-200" />
                      </motion.button>
                    </div>

                    {/* Product Details */}
                    <div className="p-4 space-y-3 bg-white dark:bg-dark-elevated">
                      <h3 className="text-base font-semibold text-gray-900 dark:text-white line-clamp-2">
                        {product.name}
                      </h3>

                      <div className="flex items-center justify-between">
                        <p className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">
                          ₦{product.price.toLocaleString()}
                        </p>
                      </div>

                      {/* Add to Cart Button */}
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center justify-center w-full h-9 md:h-10 rounded-full border border-black"
                      >
                        Add to Cart
                      </motion.button>
                    </div>
                  </Link>

                  {/* Subtle glow on hover */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-sky-500/5 via-blue-500/5 to-sky-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>

      {/* Custom Swiper Styles */}
      <style>{`
        .bestsellers-swiper {
          padding-bottom: 50px;
        }
        .bestsellers-swiper :global(.swiper-pagination) {
          bottom: 10px;
        }
        .bestsellers-swiper :global(.swiper-pagination-bullet) {
          background: rgba(0, 0, 0, 0.3);
          opacity: 0.6;
        }
        .bestsellers-swiper :global(.swiper-pagination-bullet-active) {
          background: #ec4899;
          opacity: 1;
        }
      `}</style>
    </section>
  );
}
