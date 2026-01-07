// CategoryFetcher.tsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Heart } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { categoryApi, productApi } from "@/services/api";
import { ProductData, ProductCategoryData } from "@/types";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 100, damping: 15 },
  },
};

type CategorySection = {
  category: ProductCategoryData;
  products: ProductData[];
};

export default function CategoryFetcher() {
  const navigate = useNavigate();
  const [sections, setSections] = useState<CategorySection[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setLoading(true);
      setCategoriesError(null);

      try {
        const categoriesResponse = await categoryApi.getCategories();
        const categories = categoriesResponse || [];

        const sectionsPromises = categories.map(async (cat: any) => {
          try {
            const productsResp = await productApi.getProductsByCategory(
              Number(cat.id)
            );
            const products = productsResp || [];
            return { category: cat as ProductCategoryData, products };
          } catch (err) {
            console.warn(`Failed products for category ${cat.id}`, err);
            return { category: cat, products: [] as ProductData[] };
          }
        });

        let resolved: CategorySection[] = await Promise.all(sectionsPromises);
        resolved = resolved.filter((sec) => sec.products.length > 0);

        if (!mounted) return;
        setSections(resolved);
      } catch (err) {
        console.error("Failed to fetch categories", err);
        if (mounted) setCategoriesError("Failed to load categories");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <section className="py-6 text-center">Loading categories...</section>
    );
  }

  if (categoriesError) {
    return (
      <section className="py-6 text-center text-red-600">
        {categoriesError}
      </section>
    );
  }

  return (
    <section className="py-4 bg-gray-50">
      <div className="md:px-6">
        {sections.length === 0 ? (
          <div className="text-center py-10">No categories available</div>
        ) : (
          sections.map((sec) => {
            const category = sec.category;
            const products = sec.products;
            const name = category?.attributes?.name || "Category";

            return (
              <div key={category.id} className="mb-10">
                {/* Section header */}
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="mb-10 md:mb-6"
                >
                  <div className="flex items-center justify-between bg-red-950 text-white py-2 md:py-3 rounded-t-md px-4 md:px-10">
                    <h2 className="text-lg md:text-xl font-sans">
                      {name.toUpperCase()}
                    </h2>

                    <button
                      onClick={() => navigate(`/category/${category.id}`)}
                      className="text-sm underline hover:text-gray-200"
                    >
                      See All
                    </button>
                  </div>
                </motion.div>

                {/* Products Carousel */}
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="px-6 py-2"
                >
                  {products.length === 0 ? (
                    <div className="text-center py-8">
                      No products in this category
                    </div>
                  ) : (
                    <Swiper
                      modules={[Autoplay, Pagination]}
                      spaceBetween={16}
                      slidesPerView={2}
                      breakpoints={{
                        640: { slidesPerView: 2 },
                        900: { slidesPerView: 5 },
                      }}
                      autoplay={{ delay: 4000, disableOnInteraction: false }}
                      loop={true}
                      pagination={{ clickable: true }}
                      className="category-swiper"
                    >
                      {products.map((product, index) => (
                        <SwiperSlide
                          key={`${category.id}-${product.id}`}
                          className="mb-10"
                        >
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
                            className="group relative w-full bg-white/80 rounded-2xl shadow-lg hover:shadow-2xl border border-gray-200/50 overflow-hidden transition-all duration-500"
                          >
                            <Link
                              to={`/products/${product.id}`}
                              className="block"
                            >
                              {/* Product Badge */}
                              <div className="absolute top-2 left-2 z-10">
                                <motion.span
                                  initial={{ scale: 0, rotate: -180 }}
                                  animate={{ scale: 1, rotate: 0 }}
                                  transition={{
                                    delay: 0.2 + (index % 5) * 0.05,
                                    type: "spring",
                                    stiffness: 200,
                                  }}
                                  className="inline-block px-3 py-1 text-xs font-bold text-white rounded-full bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg"
                                >
                                  Featured
                                </motion.span>
                              </div>

                              {/* Product Image */}
                              <div className="relative w-full h-36 overflow-hidden rounded-t-2xl bg-gray-100">
                                <img
                                  src={
                                    product?.attributes?.images ||
                                    "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400"
                                  }
                                  alt={product.attributes?.name}
                                  className="object-cover w-full h-full group-hover:scale-110 transition-all duration-700 ease-out"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                {/* Floating Heart */}
                                <motion.button
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  className="p-3 absolute bottom-[70%] right-2 bg-white rounded-full shadow-lg border border-white/20"
                                >
                                  <Heart className="w-5 h-5 text-gray-700 group-hover:text-red-500 transition-colors" />
                                </motion.button>
                              </div>

                              <div className="p-3">
                                <h3 className="font-semibold line-clamp-2">
                                  {product.attributes?.name}
                                </h3>

                                <p className="text-red-600 font-bold mt-1">
                                  ₦
                                  {Number(
                                    product.attributes?.product_price
                                  ).toFixed(2)}
                                </p>
                              </div>
                            </Link>
                          </motion.div>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  )}
                </motion.div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
