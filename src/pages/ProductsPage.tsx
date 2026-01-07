// src/pages/ProductsPage.tsx

import { useState, useMemo } from "react";
import {
  Search,
  Filter,
  ShoppingCart,
  Sparkles,
  TrendingUp,
  Package,
  Clock,
  Heart,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import UserLayout from "@/components/layouts/UserLayout";
import { Link } from "react-router-dom";
import { products } from "@/data/data"; // Local static data
import useScrollToTop from "../components/useScrollToTop";

const ProductsPage = () => {
  useScrollToTop();
  const [searchTerm, setSearchTerm] = useState("");

  // Client-side filtering using useMemo for performance
  const filteredProducts = useMemo(() => {
    if (!searchTerm) return products;

    return products.filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut" as const,
      },
    },
  };

  const heroVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <UserLayout>
      <div className="relative min-h-screen bg-gray-50 dark:bg-dark-elevated">
        {/* Hero Section */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={heroVariants}
          className="relative bg-gradient-to-br from-primary via-accent to-primary dark:from-primary/90 dark:via-accent/90 dark:to-primary/90 py-6 md:py-10 mb-8 overflow-hidden"
          style={{
            backgroundImage:
              "ur[](https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&h=400&fit=crop)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundBlendMode: "overlay",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-accent/85 to-primary/90 dark:from-primary/95 dark:via-accent/90 dark:to-primary/95 backdrop-blur-sm"></div>

          <div className="absolute inset-0 opacity-10">
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"
            />
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute bottom-10 right-10 w-96 h-96 bg-accent rounded-full blur-3xl"
            />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-white/20 dark:bg-white/10 backdrop-blur-md px-5 py-1.5 rounded-full mb-5 border border-white/30"
              >
                <Sparkles className="h-4 w-4 text-white" />
                <span className="text-white font-medium text-sm">
                  Premium Collection
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-2xl md:text-4xl font-bold text-white mb-4 tracking-tight"
              >
                All Products
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-lg md:text-xl text-white/90 leading-relaxed"
              >
                Discover our amazing collection of premium skincare products
              </motion.p>
            </div>
          </div>
        </motion.div>

        <div className="flex gap-6">
          <div className="flex-1 container mx-auto px-1 md:px-4 pb-8">
            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-20 md:mb-32"
            >
              <div className="flex gap-3 w-full md:w-auto">
                <div className="relative flex-1 md:w-96">
                  <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground dark:text-gray-500 pointer-events-none" />
                  <Input
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-11 h-11 bg-white dark:bg-dark-surface border-gray-200 dark:border-gray-700 focus:border-primary dark:focus:border-primary rounded-lg shadow-sm"
                  />
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-11 w-11 rounded-lg bg-white dark:bg-dark-surface border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-dark-elevated shadow-sm"
                >
                  <Filter className="h-5 w-5 dark:text-gray-300" />
                </Button>
              </div>

              <div className="flex items-center gap-3 text-sm text-muted-foreground dark:text-gray-400">
                <TrendingUp className="h-4 w-4" />
                <span className="font-medium">
                  {filteredProducts.length}{" "}
                  {filteredProducts.length === 1 ? "Product" : "Products"}
                </span>
              </div>
            </motion.div>

            {/* Products Grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-3 md:gap-x-5 gap-y-0"
            >
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  variants={itemVariants}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="mt-[-8vh] md:mt-[-12vh]"
                >
                  <Card className="overflow-hidden bg-white dark:bg-dark-surface border-gray-200 dark:border-gray-800 hover:border-primary/30 dark:hover:border-primary/30 shadow-sm hover:shadow-lg dark:shadow-gray-900/30 transition-all duration-300 group rounded-lg h-[80%] md:h-[70%] flex flex-col">
                    {/* Product Image */}
                    <Link
                      to={`/product/${product.id}`} // Matches your current route
                      className="block relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-800"
                    >
                      <motion.img
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />

                      {/* Best Seller Badge */}
                      {product.bestSeller && (
                        <div className="absolute top-2 left-2">
                          <Badge className="bg-pink-500 hover:bg-pink-600 text-white border-0 text-xs font-medium px-2 py-0.5 shadow-md">
                            Best Seller
                          </Badge>
                        </div>
                      )}

                      {/* In Stock Badge */}
                      <div className="absolute top-2 right-2">
                        <Badge className="bg-emerald-500 hover:bg-emerald-600 text-white border-0 text-xs font-medium px-2 py-0.5 shadow-md">
                          In Stock
                        </Badge>
                      </div>

                      {/* Wishlist Button */}
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="absolute top-2 left-2 w-8 h-8 bg-white dark:bg-dark-surface rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      >
                        <Heart className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                      </motion.button>
                    </Link>

                    {/* Product Info */}
                    <CardContent className="p-4 flex-1 flex flex-col">
                      <div className="mt-auto">
                        {/* Product Name */}
                        <Link to={`/product/${product.id}`}>
                          <h3 className="font-semibold text-sm text-foreground dark:text-white mb-2 line-clamp-2 min-h-[2.5rem] group-hover:text-primary dark:group-hover:text-primary transition-colors leading-tight">
                            {product.name}
                          </h3>
                        </Link>

                        {/* Price */}
                        <div className="flex items-baseline gap-2 mb-4">
                          <span className="text-lg md:text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                            ₦{product.price.toLocaleString()}
                          </span>
                        </div>

                        {/* Add to Cart Button */}
                        <Button
                          asChild
                          size="sm"
                          className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white shadow-sm hover:shadow-md transition-all rounded-lg h-8 md:h-9 text-sm font-semibold"
                        >
                          <Link to={`/product/${product.id}`}>
                            <ShoppingCart className="h-3.5 w-3.5 mr-1.5" />
                            View Product
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            {/* No Results State */}
            {filteredProducts.length === 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center py-16 bg-white dark:bg-dark-surface rounded-2xl shadow-lg mt-8"
              >
                <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="h-10 w-10 text-gray-400 dark:text-gray-600" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground dark:text-white mb-2">
                  No products found
                </h3>
                <p className="text-muted-foreground dark:text-gray-400 text-lg">
                  Try adjusting your search terms
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </UserLayout>
  );
};

export default ProductsPage;
