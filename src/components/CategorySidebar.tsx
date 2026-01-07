import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Sparkles, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { categoryApi } from "@/services/api";
import { ProductCategoryData } from "@/types";
import { Shirt } from "lucide-react";
import { dummyCategories } from "@/data/data";

export default function CategorySidebar() {
  const [hoveredCategory, setHoveredCategory] = useState<number | null>(null);

  const categoryColors = [
    "from-red-500 to-red-600",
    "from-pink-500 to-pink-600",
    "from-yellow-500 to-orange-500",
    "from-orange-500 to-orange-600",
    "from-green-500 to-green-600",
    "from-red-500 to-red-600",
  ];

  return (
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
            className="p-2 bg-gradient-to-br from-red-500 to-orange-600 rounded-xl"
          >
            <Sparkles className="w-5 h-5 text-white" />
          </motion.div>
          <h2 className="text-lg font-bold bg-gradient-to-r from-gray-800 to-gray-600 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent">
            Shop by Category
          </h2>
        </motion.div>

        <ul className="space-y-2">
          {dummyCategories.map((category, index) => {
            const color = categoryColors[index % categoryColors.length];

            return (
              <motion.li
                key={category.id}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="relative group"
                onMouseLeave={() => setHoveredCategory(null)}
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
                        <Shirt className="w-4 h-4" />
                      </motion.div>
                      <span className="font-medium">
                        {category.attributes.name}
                      </span>
                    </div>

                    <motion.div whileHover={{ x: 4 }} className="relative z-10">
                      <ChevronRight className="w-4 h-4" />
                    </motion.div>
                  </motion.div>
                </Link>
              </motion.li>
            );
          })}
        </ul>

        {/* Promotional banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-8 p-4 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 rounded-2xl text-white relative overflow-hidden"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute -top-2 -right-2 w-12 h-12 bg-white/10 rounded-full"
          />
          <div className="relative z-10">
            <p className="text-sm font-semibold mb-1">🔥 Limited Time</p>
            <p className="text-xs opacity-90">Up to 70% OFF</p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
