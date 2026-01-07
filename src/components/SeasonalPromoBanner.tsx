import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Timer, Tag } from "lucide-react";
import { Link } from "react-router-dom";
import slide1 from "../assets/img/slide1.jpg";

export default function SeasonalPromoBanner() {
  return (
    <section className="relative py-12 lg:py-16 ">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30 dark:opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-sky-200 to-cyan-300 dark:from-sky-800 dark:to-cyan-900 rounded-full blur-2xl animate-pulse"></div>
        <div
          className="absolute bottom-20 right-20 w-48 h-48 bg-gradient-to-br from-indigo-200 to-sky-300 dark:from-indigo-800 dark:to-sky-900 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
          className="relative flex flex-col lg:flex-row items-center rounded-3xl overflow-hidden shadow-2xl bg-white/80 dark:bg-dark-elevated/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/30"
        >
          {/* Floating Elements */}
          <motion.div
            animate={{
              y: [-10, 10, -10],
              rotate: [0, 5, 0, -5, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-6 left-6 z-10 bg-sky-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg flex items-center gap-1.5"
          >
            <Sparkles className="w-4 h-4" />
            50% OFF
          </motion.div>

          <motion.div
            animate={{
              y: [10, -10, 10],
              x: [0, 5, 0, -5, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
            className="absolute top-6 right-6 z-10 bg-gradient-to-r from-indigo-500 to-sky-500 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg flex items-center gap-1.5"
          >
            <Timer className="w-4 h-4" />
            Limited Time
          </motion.div>

          {/* Left Side - Image */}
          <div className="relative w-full lg:w-1/2 h-72 md:h-96 lg:h-[510px] group overflow-hidden">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative w-full h-full"
            >
              <img
                src={slide1}
                alt="Little Angel Diapers & Wipes"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </motion.div>

            {/* Floating Tag */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.2, type: "spring" }}
              className="absolute bottom-6 left-6 bg-white/95 dark:bg-dark-elevated/95 backdrop-blur-sm px-4 py-2 rounded-xl shadow-lg flex items-center gap-2 text-sm font-semibold"
            >
              <Tag className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              <span className="text-gray-800 dark:text-gray-200">
                Baby & Adult Care
              </span>
            </motion.div>
          </div>

          {/* Right Side - Content */}
          <div className="px-5 py-8 md:p-12 flex flex-col justify-center items-start w-full lg:w-1/2 space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5 text-sky-500 dark:text-sky-400" />
              <span className="text-sm uppercase tracking-widest text-sky-600 dark:text-sky-400 font-bold">
                Limited Time Offer
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-2xl md:text-5xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-indigo-600 to-cyan-600 dark:from-sky-300 dark:via-indigo-300 dark:to-cyan-300 leading-tight"
            >
              Little Angel Mega Sale
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="flex items-center gap-3"
            >
              <span className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-600">
                50%
              </span>
              <span className="text-2xl md:text-3xl font-bold text-gray-700 dark:text-gray-300">
                OFF
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-lg text-gray-800 dark:text-gray-300 leading-relaxed max-w-md"
            >
              Shop our range of premium baby diapers, wipes, pull-ups, and adult
              diapers. Soft, absorbent, and gentle on sensitive skin — perfect
              for your little ones and loved ones!
            </motion.p>

            {/* Features List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400"
            >
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 bg-sky-500 rounded-full"></div>
                Free Shipping
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                Hypoallergenic Products
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                Safe for Babies & Adults
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="pt-4"
            >
              <Link
                to="/sale"
                className="group relative inline-flex items-center px-8 py-3 bg-gradient-to-r from-sky-500 via-indigo-500 to-cyan-600 text-white rounded-2xl font-bold text-lg hover:from-sky-600 hover:via-indigo-600 hover:to-cyan-700 dark:from-sky-400 dark:via-indigo-400 dark:to-cyan-400 dark:text-gray-900 transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:-translate-y-1"
              >
                <span className="relative z-10">Shop the Sale</span>
                <motion.div
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                  className="ml-3"
                >
                  <ArrowRight className="w-6 h-6" />
                </motion.div>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transform -skew-x-12 group-hover:translate-x-full transition-all duration-700"></div>
              </Link>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex items-center gap-4 pt-2 text-xs text-gray-500 dark:text-gray-400"
            >
              <div className="flex items-center gap-1">
                <div className="flex -space-x-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="w-3 h-3 bg-yellow-400 rounded-full border border-white dark:border-gray-800"
                    ></div>
                  ))}
                </div>
                <span className="ml-2">4.9/5 Rating</span>
              </div>
              <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
              <span>10,000+ Happy Customers</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
