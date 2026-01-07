import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  User,
  ShoppingCart,
  Menu,
  ChevronDown,
  X,
  MapPin,
  Globe,
  Phone,
  Truck,
  Gift,
  Percent,
  LogOut,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { categoryApi } from "@/services/api";
// import { ProductCategoryData } from "@/types";
import { dummyCategories } from "@/data/data";
import logo from "@/assets/img/LittleAngelLogo.png";

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("New York, NY");
  const [locLoading, setLocLoading] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await categoryApi.getCategories();
        // setCategories(data);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    let cancelled = false;
    const fetchIpLocation = async () => {
      setLocLoading(true);
      try {
        const res = await fetch("https://ipapi.co/json/");
        if (!res.ok) throw new Error(`ipapi error ${res.status}`);
        const data = await res.json();
        const region = data.region || data.region_code || data.city || null;
        const country = data.country_name || data.country || null;

        if (!cancelled) {
          if (region && country) setSelectedLocation(`${region}, ${country}`);
          else if (country) setSelectedLocation(country);
        }
      } catch (err) {
        console.warn("ipapi lookup failed:", err);
      } finally {
        if (!cancelled) setLocLoading(false);
      }
    };
    fetchIpLocation();
    return () => {
      cancelled = true;
    };
  }, []);

  const quickLinks = [
    { name: "Today's Deals", icon: Percent, href: "/deals" },
    { name: "Gift Cards", icon: Gift, href: "/gift-cards" },
    { name: "Customer Service", icon: Phone, href: "/support" },
  ];

  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  const mobileMenuVariants = {
    hidden: { x: "-100%", opacity: 0 },
    visible: { x: 0, opacity: 1 },
    exit: { x: "-100%", opacity: 0 },
  };

  const megaMenuVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
  };

  return (
    <>
      {/* Top Bar */}
      <div className="hidden md:block bg-gray-900 text-white text-sm py-1">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center space-x-3">
              <Truck size={14} />
              <span>Free shipping on orders over $50</span>
              <span className="hidden lg:inline">• 30-day returns</span>
            </div>
            <div className="flex items-center space-x-4">
              <button className="flex items-center hover:underline">
                <MapPin size={14} className="mr-1" />
                <span>
                  {locLoading ? "Detecting…" : `Deliver to ${selectedLocation}`}
                </span>
              </button>
              <div className="flex items-center">
                <Globe size={14} className="mr-1" />
                <select className="bg-transparent text-white text-sm">
                  <option>EN</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          {/* DESKTOP LAYOUT */}
          <div className="hidden md:flex items-center justify-between py-3">
            {/* Replaced text with logo */}
            <Link
              to="/"
              className="mr-8 flex items-center gap-2 sm:gap-3 group"
            >
              <img
                src={logo}
                alt="Neat Approach Ventures Logo"
                className="w-10 sm:w-12 md:w-14 object-contain"
              />

              <h2
                className="font-bold tracking-tight leading-none
    text-base sm:text-lg md:text-xl lg:text-2xl
    text-sky-600 dark:text-white
    group-hover:text-sky-600 transition-colors"
              >
                Little Angel
                <span className="block text-xs sm:text-sm md:text-base font-medium text-sky-600 dark:text-white">
                  Products
                </span>
              </h2>
            </Link>

            <div className="flex-1 max-w-3xl mx-4">
              <div className="relative">
                <select className="absolute left-0 top-0 h-full px-3 bg-gray-100 border-r rounded-l-full text-sm">
                  <option>All</option>
                </select>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products, brands and more..."
                  className="w-full py-2.5 pl-24 pr-12 border border-gray-300 rounded-full focus:outline-none focus:border-sky-500"
                />
                <button className="absolute right-0 top-0 h-full px-5 bg-sky-600 text-white rounded-r-full hover:bg-sky-700">
                  <Search size={20} />
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div
                className="relative"
                onMouseEnter={() => setIsUserMenuOpen(true)}
                onMouseLeave={() => setIsUserMenuOpen(false)}
              >
                <button className="flex items-center space-x-1 text-gray-700 hover:text-sky-600">
                  <User size={26} />
                  <span className="text-sm font-medium">Account</span>
                </button>

                <AnimatePresence>
                  {isUserMenuOpen && (
                    <motion.div
                      variants={menuVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="absolute right-0 mt-2 w-64 bg-white shadow-xl rounded-lg border overflow-hidden"
                    >
                      {user ? (
                        <>
                          <div className="p-4 border-b">
                            <p className="font-bold">Hello, {user.name}!</p>
                            <p className="text-sm text-gray-600">
                              {user.email}
                            </p>
                          </div>
                          <Link
                            to="/user/dashboard"
                            className="block px-4 py-3 hover:bg-gray-50"
                          >
                            Dashboard
                          </Link>
                          <Link
                            to="/user/orders"
                            className="block px-4 py-3 hover:bg-gray-50"
                          >
                            My Orders
                          </Link>
                          <button
                            onClick={() => {
                              logout();
                              navigate("/");
                            }}
                            className="w-full text-left px-4 py-3 text-sky-600 hover:bg-sky-50 flex items-center gap-2"
                          >
                            <LogOut size={16} /> Logout
                          </button>
                        </>
                      ) : (
                        <>
                          <div className="p-4 border-b">
                            <p className="font-bold">Hello, Guest</p>
                            <Link
                              to="/auth/login"
                              className="btn btn-primary btn-sm mt-2 w-full"
                            >
                              Sign In
                            </Link>
                          </div>
                          <Link
                            to="/auth/register"
                            className="block px-4 py-3 hover:bg-gray-50"
                          >
                            Create Account
                          </Link>
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                to="/cart"
                className="relative flex items-center space-x-1 text-gray-700 hover:text-sky-600"
              >
                <ShoppingCart size={26} />
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-sky-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
                <span className="text-sm font-medium">Cart</span>
              </Link>
            </div>
          </div>

          {/* MOBILE LAYOUT */}
          <div className="md:hidden">
            <div className="fixed top-0 left-0 right-0 bg-white z-50">
              <div className="flex items-center justify-between px-4 py-2">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                    aria-label="Toggle menu"
                  >
                    <AnimatePresence mode="wait">
                      {isMobileMenuOpen ? (
                        <motion.div
                          key="close"
                          initial={{ rotate: -90 }}
                          animate={{ rotate: 0 }}
                          exit={{ rotate: 90 }}
                        >
                          <X size={26} className="text-gray-800" />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="menu"
                          initial={{ rotate: 90 }}
                          animate={{ rotate: 0 }}
                          exit={{ rotate: -90 }}
                        >
                          <Menu size={26} className="text-gray-800" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>

                  {/* Mobile logo */}
                  <Link to="/" className="flex items-center">
                    <img
                      src={logo} // ← Same logo as desktop
                      alt="ChuksDavis Logo"
                      className="h-9 w-auto object-contain"
                    />
                  </Link>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    onClick={() =>
                      navigate(user ? "/user/dashboard" : "/auth/login")
                    }
                    className="p-2 rounded-full hover:bg-gray-100"
                  >
                    <User size={24} className="text-gray-700" />
                  </button>

                  <Link
                    to="/cart"
                    className="relative p-2 rounded-full hover:bg-gray-100"
                  >
                    <ShoppingCart size={24} className="text-gray-700" />
                    {itemCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-sky-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                        {itemCount}
                      </span>
                    )}
                  </Link>
                </div>
              </div>

              <div className="px-4 pb-1">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="w-full py-2 pl-4 pr-12 text-sm border border-gray-300 rounded-full focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                  />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-sky-600 text-white p-2 rounded-full hover:bg-sky-700">
                    <Search size={15} />
                  </button>
                </div>
              </div>
            </div>
            <div className="h-28" />
          </div>

          {/* Desktop Bottom Row */}
          <div className="hidden md:flex items-center justify-between border-t pt-3 pb-2">
            <div
              className="relative"
              onMouseEnter={() => setIsCategoriesOpen(true)}
              onMouseLeave={() => setIsCategoriesOpen(false)}
            >
              <button className="flex items-center bg-sky-600 text-white px-5 py-2.5 rounded-lg hover:bg-sky-700">
                <Menu size={18} className="mr-2" />
                All Categories
                <ChevronDown size={16} className="ml-2" />
              </button>

              <AnimatePresence>
                {isCategoriesOpen && (
                  <motion.div
                    variants={megaMenuVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="absolute top-full left-0 mt-2 w-screen max-w-5xl bg-white shadow-2xl rounded-lg border z-50"
                  >
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6">
                      {dummyCategories.map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/category/${cat.id}`}
                          className="p-3 rounded hover:bg-sky-50 transition-colors"
                          onClick={() => setIsCategoriesOpen(false)}
                        >
                          <div className="font-medium text-gray-800">
                            {cat.attributes.name}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {cat.attributes.products_count || 0} items
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center space-x-8">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="flex items-center text-gray-700 hover:text-sky-600"
                >
                  <link.icon size={18} className="mr-2" />
                  <span className="text-sm">{link.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Side Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-0 bg-white z-40 md:hidden overflow-y-auto pt-32"
          >
            <div className="px-6 py-4 space-y-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-bold">
                    Hello, {user ? user.name : "Guest"}
                  </span>
                  {!user ? (
                    <Link to="/auth/login" className="text-sky-600 font-medium">
                      Sign In
                    </Link>
                  ) : (
                    <button
                      onClick={() => {
                        logout();
                        navigate("/");
                      }}
                      className="text-sky-600 font-medium"
                    >
                      Logout
                    </button>
                  )}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-3">Shop by Category</h3>
                {dummyCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/category/${cat.id}`}
                    className="block py-3 border-b border-gray-200 text-gray-700"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {cat.attributes.name}
                  </Link>
                ))}
              </div>

              <div className="space-y-3">
                <Link
                  to="/products"
                  className="block text-gray-700 text-lg"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  All Products
                </Link>
                <Link
                  to="/deals"
                  className="block text-gray-700 text-lg"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Today's Deals
                </Link>
                <Link
                  to="/user/orders"
                  className="block text-gray-700 text-lg"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  My Orders
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
