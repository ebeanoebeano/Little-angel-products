import { apiFetch } from '@/lib/api';
import { 
  User, Admin, Transaction, Complaint, CartItem,
  LoginDto, AuthResponse, CreateUserDto, CreateAdminDto, CreateComplaintDto, CartDto,
  CustomProductResponse, CustomProductCategoryResponse, ProductDetailResponse,
  CustomOrder, CreateCustomOrderDto, CreateCustomOrderItemDto, CustomOrderWithProductsResponse, CustomOrderProductItem
} from '@/types';

// Auth API
export const authApi = {
  // User authentication
  loginUser: (credentials: LoginDto) => 
    apiFetch.post<AuthResponse>('/auth/user', credentials),

  // Admin authentication  
  loginAdmin: (credentials: LoginDto) => 
    apiFetch.post<AuthResponse>('/auth/admin', credentials),

  // User registration
  registerUser: (userData: CreateUserDto) => 
    apiFetch.post<User>('/user', userData),
};

// User API
export const userApi = {
  // Get all users (admin only)
  getAllUsers: () => apiFetch.get<User[]>('/user'),
  
  // Get user profile
  getProfile: (userId: string) => 
    apiFetch.get<User>(`/user/${userId}`),
  
  // Update user details
  updateDetails: (userData: Partial<User>) => 
    apiFetch.patch<User>('/user/details', userData),
  
  // Update user password
  updatePassword: (data: { currentPassword: string; newPassword: string }) => 
    apiFetch.patch('/user/password', data),
  
  // Update user avatar
  updateAvatar: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return apiFetch.patchFormData<{ imageUrl: string }>('/user/image', formData);
  },
  
  // Send verification email
  sendVerification: (userId: string, token?: string) => 
    apiFetch.post(`/user/${userId}/send-verification${token ? `?token=${token}` : ''}`),
  
  // Verify email
  verifyEmail: (userId: string, token: string) => 
    apiFetch.post(`/user/${userId}/verify-email?token=${token}`),
  
  // Request password reset
  requestPasswordReset: (email: string) => 
    apiFetch.post('/user/reset-password', { email }),
  
  // Verify password reset
  verifyPasswordReset: (userId: string, token: string) => 
    apiFetch.get(`/user/${userId}/verify-reset?token=${token}`),
  
  // Update password with reset token
  updatePasswordWithReset: (userId: string, data: { password: string; confirmPassword: string }) => 
    apiFetch.post(`/user/${userId}/update-reset`, data),
};

// Cart API
export const cartApi = {
  // Get user cart
  getCart: () => apiFetch.get<CartItem[]>('/user/cart'),
  
  // Add to cart
  addToCart: (cartData: CartDto) => apiFetch.post<CartItem>('/user/cart', cartData),
  
  // Update cart item quantity
  updateCartItem: (cartData: CartDto) => apiFetch.patch<CartItem>('/user/cart', cartData),
  
  // Remove from cart
  removeFromCart: (productId: string) => apiFetch.delete(`/user/cart/${productId}`),
};

// Product API (External)
export const productApi = {
  // Get all products from external API
  getProducts: () => apiFetch.get<CustomProductResponse>('/product/custom'),
  
  // Get single product from external API
  getProduct: (id: number) => apiFetch.get<ProductDetailResponse>(`/product/custom/${id}`),
  
  // Get products by category from external API
  getProductsByCategory: (categoryId: number) => 
    apiFetch.get<CustomProductResponse>(`/product/custom/category/${categoryId}`),
    
  // Get enriched cart items with product details
  getCartDetails: (cartItems: CreateCustomOrderItemDto[]) =>
    apiFetch.post<CustomOrderProductItem[]>('/product/custom/cart', cartItems),
};

// Category API (External)
export const categoryApi = {
  // Get all categories from external API
  getCategories: () => apiFetch.get<CustomProductCategoryResponse>('/category'),
};

// Removed SubCategory API - products are now fetched from external API

// Custom Order API
export const orderApi = {
  // Create custom order
  createOrder: (orderData: CreateCustomOrderDto) => 
    apiFetch.post<{ order: CustomOrder; transaction: { createTransaction: Transaction; url: string } }>('/order/custom', orderData),
  
  // Get all custom orders (admin only)
  getOrders: () => apiFetch.get<CustomOrder[]>('/order/custom'),
  
  // Get single order with product details
  getOrderWithProducts: (orderId: string) => 
    apiFetch.get<CustomOrderWithProductsResponse>(`/order/custom/product/${orderId}`),
  
  // Get user orders
  getUserOrders: () => apiFetch.get<CustomOrder[]>('/order/custom/user'),
  
  // Update order status (admin only)
  updateOrder: (id: string, data: Partial<CustomOrder>) => 
    apiFetch.patch<CustomOrder>(`/order/custom/${id}`, data),
};

// Transaction API
export const transactionApi = {
  // Get all transactions (admin only)
  getTransactions: () => apiFetch.get<Transaction[]>('/transaction/custom'),
  
  // Update transaction status (Manual only - admin)
  updateTransactionStatus: (id: string, status: 'FAILED' | 'SUCCESS' | 'PENDING') => 
    apiFetch.patch<Transaction>(`/transaction/custom/${id}`, { status }),
  
  // Resend manual transaction info (user)
  resendManualTransaction: (id: string, data: { senderAcctName: string; senderAcctNumber: string; bankName: string }) =>
    apiFetch.patch<Transaction>(`/transaction/custom/${id}`, data),
    
  // Regenerate payment URL (Gateway - user)
  regeneratePaymentUrl: (id: string) =>
    apiFetch.post<{ reference: string; url: string }>(`/transaction/custom/${id}`),
};

// Complaint API
export const complaintApi = {
  // Create complaint
  createComplaint: (complaintData: CreateComplaintDto) => 
    apiFetch.post<Complaint>('/complaints', complaintData),
  
  // Get all complaints (admin only)
  getComplaints: () => apiFetch.get<Complaint[]>('/complaint'),
  
  // Get single complaint
  getComplaint: (id: string) => apiFetch.get<Complaint>(`/complaint/${id}`),
  
  // Get user complaints
  getUserComplaints: (userId: string) => apiFetch.get<Complaint[]>(`/complaint/user/${userId}`),
  
  // Get complaints by status (admin only)
  getComplaintsByStatus: (status: string) => apiFetch.get<Complaint[]>(`/complaint/status/${status}`),
  
  // Update complaint (admin only)
  updateComplaint: (id: string, data: Partial<Complaint>) => 
    apiFetch.patch<Complaint>(`/complaint/${id}`, data),
  
  // Delete complaint (admin only)
  deleteComplaint: (id: string) => apiFetch.delete(`/complaint/${id}`),
};

// Admin API
export const adminApi = {
  // Get all admins
  getAdmins: () => apiFetch.get<Admin[]>('/admin/'),
  
  // Get single admin
  getAdmin: (id: string) => apiFetch.get<Admin>(`/admin/${id}`),
  
  // Create admin
  createAdmin: (adminData: CreateAdminDto) => apiFetch.post<Admin>('/admin', adminData),
  
  // Delete admin
  deleteAdmin: (id: string) => apiFetch.delete(`/admin/${id}`),
};
