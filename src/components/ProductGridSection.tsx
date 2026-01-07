import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { products } from "@/data/data";

// Re-use the same card variants from the featured section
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

export default function ProductGridSection() {
  return (
    <section className="py-8 md:py-12 bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-dark-surface dark:via-dark-surface dark:to-dark-elevated">
      <div className="container mx-auto px-4 md:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-10"
        >
          <h2 className="text-lg md:text-2xl font-normal text-gray-900 dark:text-white">
            More Products
          </h2>
        </motion.div>

        {/* Responsive Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6"
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={cardVariants}
              whileHover={{
                y: -12,
              }}
              className="group relative bg-white dark:bg-dark-elevated rounded hover:shadow-2xl border border-gray-200/50 h-72 w-40 md:h-80 md:w-52 dark:border-gray-700/50 overflow-hidden transition-all duration-500"
            >
              <Link to={`/product/${product.id}`} className="block">
                {/* Product Image - Same aspect ratio as featured slider */}
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-100">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="object-cover w-full h-full group-hover:scale-110 transition-all duration-700 ease-out"
                  />
                </div>

                {/* Product Details - Identical to featured section */}
                <div className="p-4 space-y-3 bg-white dark:bg-dark-elevated">
                  <h3 className="text-base font-semibold text-gray-900 dark:text-white line-clamp-2">
                    {product.name}
                  </h3>

                  <div className="flex items-center justify-between">
                    <p className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">
                      ₦{product.price.toLocaleString()}
                    </p>
                  </div>

                  {/* Add to Cart Button - Full width, same as featured */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center justify-center w-full h-7 md:h-8 rounded-full border-black border"
                  >
                    Add to Cart
                  </motion.button>
                </div>
              </Link>

              {/* Subtle glow on hover - exactly the same */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-sky-500/5 via-blue-500/5 to-sky-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
