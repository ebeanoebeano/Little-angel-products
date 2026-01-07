import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { CartProvider } from "@/contexts/CartContext";

// User Pages
import Index from "./pages/Index";
import ProductsPage from "./pages/ProductsPage";
import CategoryProductsPage from "./pages/CategoryProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import UserLoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import UserProfilePage from "./pages/user/ProfilePage";
import UserOrdersPage from "./pages/user/OrdersPage";
import ComplaintsPage from "./pages/user/ComplaintsPage";

// Admin Pages
import AdminLoginPage from "./pages/admin/LoginPage";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminOrders from "./pages/admin/Orders";
import OrderDetailAdmin from "./pages/admin/OrderDetail";
import AdminTransactions from "./pages/admin/Transactions";
import AdminComplaints from "./pages/admin/Complaints";
import ComplaintDetailAdmin from "./pages/admin/ComplaintDetail";
import AdminUsers from "./pages/admin/Users";
import UserDetailAdmin from "./pages/admin/UserDetail";
import AdminAdmins from "./pages/admin/Admins";
import UserDashboard from "./pages/user/Dashboard";

// Static Pages
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import FAQPage from "./pages/FAQPage";
import ShippingPage from "./pages/ShippingPage";
import PrivacyPage from "./pages/PrivacyPage";
import TermsPage from "./pages/TermsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 1,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <CartProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* User Routes */}
              <Route path="/" element={<Index />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route
                path="/category/:categoryId"
                element={<CategoryProductsPage />}
              />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/auth/login" element={<UserLoginPage />} />
              <Route path="/auth/register" element={<RegisterPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/user/dashboard" element={<UserDashboard />} />
              <Route path="/user/profile" element={<UserProfilePage />} />
              <Route path="/user/orders" element={<UserOrdersPage />} />
              <Route path="/user/complaints" element={<ComplaintsPage />} />

              {/* Admin Routes */}
              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/orders" element={<AdminOrders />} />
              <Route path="/admin/orders/:id" element={<OrderDetailAdmin />} />
              <Route
                path="/admin/transactions"
                element={<AdminTransactions />}
              />
              <Route path="/admin/complaints" element={<AdminComplaints />} />
              <Route
                path="/admin/complaints/:id"
                element={<ComplaintDetailAdmin />}
              />
              <Route path="/admin/users" element={<AdminUsers />} />
              <Route path="/admin/users/:id" element={<UserDetailAdmin />} />
              <Route path="/admin/admins" element={<AdminAdmins />} />

              {/* Static Pages */}
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/shipping" element={<ShippingPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />

              {/* Catch all */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </CartProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
