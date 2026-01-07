import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ShoppingCart,
  Heart,
  Plus,
  Minus,
  Star,
  Truck,
  Shield,
  RefreshCw,
  Package,
  ChevronRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import UserLayout from "@/components/layouts/UserLayout";
import { products } from "@/data/data";
import { useCart } from "@/contexts/CartContext";
import useScrollToTop from "@/components/useScrollToTop";

const ProductDetailPage: React.FC = () => {
  useScrollToTop();
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const product = products.find((p) => p.id === Number(id));

  const handleQuantityChange = (change: number) => {
    const newQty = quantity + change;
    if (newQty >= 1) setQuantity(newQty);
  };

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product.id, quantity, product.price, product.name);
    setQuantity(1);
  };

  if (!product) {
    return (
      <UserLayout>
        <div className="container mx-auto px-4 py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Package className="h-24 w-24 mx-auto mb-6 text-gray-300" />
            <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
              Product Not Found
            </h2>
            <p className="text-muted-foreground mb-8">
              The product you're looking for doesn't exist.
            </p>
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Link to="/products">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Products
              </Link>
            </Button>
          </motion.div>
        </div>
      </UserLayout>
    );
  }

  const features = [
    { icon: Truck, text: "Free shipping on orders over ₦50,000" },
    { icon: RefreshCw, text: "30-day return policy" },
    { icon: Shield, text: "Secure payment guaranteed" },
  ];

  return (
    <UserLayout>
      <div className="bg-gradient-to-b from-blue-50/50 to-white dark:from-gray-900 dark:to-gray-950 min-h-screen">
        <div className="container mx-auto px-4 py-6 md:py-8">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2 text-sm text-muted-foreground mb-8"
          >
            <Link to="/" className="hover:text-blue-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link
              to="/products"
              className="hover:text-blue-600 transition-colors"
            >
              Products
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-gray-900 dark:text-white font-medium">
              {product.name}
            </span>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 md:gap-10">
            {/* Product Image Section */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="relative w-60 md:w-96 h-60 md:h-80 overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xl mx-10 md:mx-20">
                {!imageLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
                  </div>
                )}
                <motion.img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onLoad={() => setImageLoaded(true)}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />

                {product.bestSeller && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="absolute top-4 left-4"
                  >
                    <Badge className="bg-blue-600 hover:bg-blue-700 text-white border-0 px-4 py-1.5 text-sm font-semibold shadow-lg">
                      <Star className="h-3 w-3 mr-1 fill-current" />
                      Best Seller
                    </Badge>
                  </motion.div>
                )}

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className="absolute top-4 right-4 p-3 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-all"
                >
                  <Heart
                    className={`h-5 w-5 transition-colors ${
                      isWishlisted
                        ? "fill-red-500 text-red-500"
                        : "text-gray-600 dark:text-gray-300"
                    }`}
                  />
                </motion.button>
              </div>

              {/* Features */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="md:grid md:grid-cols-3 gap-4 hidden"
              >
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -4 }}
                    className="flex items-center gap-3 p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm"
                  >
                    <div className="p-2 bg-blue-50 dark:bg-blue-950 rounded-lg">
                      <feature.icon className="h-5 w-5 text-blue-600" />
                    </div>
                    <span className="text-xs text-gray-600 dark:text-gray-300 font-medium">
                      {feature.text}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Product Info Section */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              {/* Title & Price */}
              <div className="space-y-4">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white leading-tight"
                >
                  {product.name}
                </motion.h1>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-baseline gap-3"
                >
                  <span className="text-2xl md:text-3xl font-bold text-blue-600">
                    ₦{product.price.toLocaleString()}
                  </span>
                  <span className="text-lg text-muted-foreground line-through">
                    ₦{(product.price * 1.2).toLocaleString()}
                  </span>
                  <Badge
                    variant="secondary"
                    className="bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400"
                  >
                    Save 20%
                  </Badge>
                </motion.div>

                {/* Rating */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="flex items-center gap-2"
                >
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    (128 reviews)
                  </span>
                </motion.div>
              </div>

              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 rounded-xl border border-blue-100 dark:border-blue-900"
              >
                <h3 className="font-semibold text-lg mb-3 text-gray-900 dark:text-white">
                  Product Description
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  High-quality skincare product formulated with premium
                  ingredients to nourish and revitalize your skin. Suitable for
                  all skin types and dermatologically tested for safety and
                  effectiveness.
                </p>
              </motion.div>

              {/* Quantity & Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-4">
                  <span className="font-semibold text-gray-900 dark:text-white">
                    Quantity:
                  </span>
                  <div className="flex items-center bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden shadow-sm">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                      className="px-4 py-3 hover:bg-blue-50 dark:hover:bg-blue-950 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Minus className="h-5 w-5 text-gray-700 dark:text-gray-300" />
                    </motion.button>
                    <span className="px-8 py-3 text-xl font-bold text-gray-900 dark:text-white min-w-[80px] text-center border-x-2 border-gray-200 dark:border-gray-700">
                      {quantity}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleQuantityChange(1)}
                      className="px-4 py-3 hover:bg-blue-50 dark:hover:bg-blue-950 transition-colors"
                    >
                      <Plus className="h-5 w-5 text-gray-700 dark:text-gray-300" />
                    </motion.button>
                  </div>
                </div>

                <div className="flex gap-4">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1"
                  >
                    <Button
                      size="lg"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-6 text-lg shadow-lg hover:shadow-xl transition-all"
                      onClick={handleAddToCart}
                    >
                      <ShoppingCart className="mr-2 h-5 w-5" />
                      Add to Cart
                    </Button>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      size="lg"
                      variant="outline"
                      className="py-6 px-6 border-2 hover:bg-blue-50 dark:hover:bg-blue-950 hover:border-blue-600 transition-all"
                      onClick={() => setIsWishlisted(!isWishlisted)}
                    >
                      <Heart
                        className={`h-5 w-5 ${
                          isWishlisted ? "fill-red-500 text-red-500" : ""
                        }`}
                      />
                    </Button>
                  </motion.div>
                </div>
              </motion.div>

              {/* Product Details */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="pt-6 border-t-2 border-gray-200 dark:border-gray-800 space-y-4"
              >
                <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-4">
                  Product Information
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <span className="text-gray-600 dark:text-gray-400 font-medium">
                      Availability
                    </span>
                    <Badge className="bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400 border-0">
                      In Stock
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <span className="text-gray-600 dark:text-gray-400 font-medium">
                      Product ID
                    </span>
                    <span className="font-mono font-semibold text-gray-900 dark:text-white">
                      #{product.id}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <span className="text-gray-600 dark:text-gray-400 font-medium">
                      Category
                    </span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      Skincare
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </UserLayout>
  );
};

export default ProductDetailPage;
