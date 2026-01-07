// ============================
// AUTH TYPES
// ============================

export interface LoginDto {
  username: string;
  password: string;
}

export interface CreateUserDto {
  name: string;
  email: string;
  password: string;
  gender: string;
  phone?: string;
  address?: string;
}

export interface CreateAdminDto {
  name: string;
  email: string;
  password: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  imageUrl?: string;
  gender: string;
  emailVerificationToken?: string;
  emailVerificationExpiry?: string;
  isEmailVerified: boolean;
  resetPasswordToken?: string;
  resetPasswordExpiry?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Admin {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  token: string;
  user?: User;
  admin?: Admin;
}

// ============================
// EXTERNAL PRODUCT TYPES
// ============================

export type CustomProductResponse = ProductData[];

export interface ProductData {
  type: string;
  id: number;
  attributes: ProductAttributes;
  links: {
    self: string;
  };
}

export interface ProductAttributes {
  name: string;
  company_id: number;
  code: string;
  expiry_date: string;
  expiry_alert_days: number;
  product_code: string;
  main_product_id: number | null;
  product_category_id: number;
  brand_id: number;
  product_cost: number;
  product_price: number;
  product_unit: string;
  sale_unit: string;
  purchase_unit: string;
  stock_alert: number | null;
  quantity_limit: string;
  order_tax: number | null;
  tax_type: number | null;
  notes: string;
  is_active: boolean;
  images: string | null;
  product_category_name: string;
  brand_name: string;
  barcode_image_url: string;
  barcode_symbol: number;
  created_at: string;
  product_unit_name: UnitName;
  purchase_unit_name: UnitName;
  sale_unit_name: UnitName;
  stock: number | null;
  warehouse: Warehouse[];
  barcode_url: string;
  in_stock: number;
  batch_number: number;
  price_type: number;
  min_bulk_sale_quantity: number;
  bulk_price: number | null;
  bulk_cost: number | null;
  company: Company;
  variants: any[];
}

export interface UnitName {
  id: number;
  name: string;
  short_name?: string;
  base_unit?: number;
  is_default?: number;
  created_at: string;
  updated_at: string;
  company_id: number;
}

export interface Warehouse {
  total_quantity: number;
  name: string;
}

export interface Company {
  id: number;
  name: string;
  hotel_status: string;
  short_name: string | null;
  email: string;
  phone: string;
  website: string | null;
  logo: string;
  dark_logo: string | null;
  small_dark_logo: string | null;
  small_light_logo: string | null;
  address: string;
  app_layout: string;
  rtl: number;
  mysqldump_command: string;
  shortcut_menus: string;
  currency_id: number | null;
  lang_id: number | null;
  website_lang_id: number | null;
  warehouse_id: number | null;
  left_sidebar_theme: string;
  primary_color: string;
  date_format: string;
  time_format: string;
  auto_detect_timezone: number;
  timezone: string;
  session_driver: string;
  app_debug: number;
  update_app_notification: number;
  created_at: string;
  updated_at: string;
  login_image: string | null;
  stripe_id: string | null;
  card_brand: string | null;
  card_last_four: string | null;
  trial_ends_at: string | null;
  subscription_plan_id: string | null;
  package_type: string;
  licence_expire_on: string | null;
  is_global: number;
  admin_id: number | null;
  referral: string;
  status: string;
  total_users: number;
  email_verification_code: string | null;
  verified: number;
  white_label_completed: number;
  disk_allocated: number;
  duration: string;
  amount: number;
  module_id: number | null;
  free_trials: number;
  image_url: string;
  media: CompanyMedia[];
}

export interface CompanyMedia {
  id: number;
  model_type: string;
  model_id: number;
  uuid: string;
  collection_name: string;
  name: string;
  file_name: string;
  mime_type: string;
  disk: string;
  conversions_disk: string;
  size: number;
  manipulations: any[];
  custom_properties: any[];
  generated_conversions: any[];
  responsive_images: any[];
  order_column: number;
  created_at: string;
  updated_at: string;
  company_id: number | null;
  original_url: string;
  preview_url: string;
}

// ============================
// PRODUCT DETAIL TYPES
// ============================

export interface ProductDetailResponse {
  data: {
    type: string;
    id: number;
    attributes: ProductDetailAttributes;
    links: {
      self: string;
    };
  };
}

export interface ProductDetailAttributes {
  name: string;
  company_id: number;
  code: string;
  expiry_date: string;
  expiry_alert_days: number;
  product_code: string;
  main_product_id: number;
  product_category_id: number;
  brand_id: number;
  product_cost: number;
  product_price: number;
  product_unit: string;
  sale_unit: string;
  purchase_unit: string;
  stock_alert: string | null;
  quantity_limit: string | null;
  order_tax: number | null;
  tax_type: string;
  notes: string | null;
  is_active: boolean;
  images: string | null;
  product_category_name: string;
  brand_name: string;
  barcode_image_url: string;
  barcode_symbol: number;
  created_at: string;
  product_unit_name: UnitName;
  purchase_unit_name: UnitName;
  sale_unit_name: UnitName;
  stock: StockInfo;
  warehouse: WarehouseInfo[];
  barcode_url: string;
  in_stock: number;
  batch_number: string | null;
  price_type: number;
  min_bulk_sale_quantity: number;
  bulk_price: number | null;
  bulk_cost: number | null;
  company: CompanyInfo;
  variants: any[];
}

export interface StockInfo {
  id: number;
  warehouse_id: number;
  product_id: number;
  company_id: number | null;
  quantity: number;
  created_at: string;
  updated_at: string;
  alert: number;
}

export interface WarehouseInfo {
  total_quantity: number;
  name: string;
}

export interface CompanyInfo {
  id: number;
  name: string;
  hotel_status: string;
  short_name: string | null;
  email: string;
  phone: string;
  website: string | null;
  logo: string;
  dark_logo: string | null;
  small_dark_logo: string | null;
  small_light_logo: string | null;
  address: string;
  app_layout: string;
  rtl: number;
  mysqldump_command: string;
  shortcut_menus: string;
  currency_id: number | null;
  lang_id: number | null;
  website_lang_id: number | null;
  warehouse_id: number | null;
  left_sidebar_theme: string;
  primary_color: string;
  date_format: string;
  time_format: string;
  auto_detect_timezone: number;
  timezone: string;
  session_driver: string;
  app_debug: number;
  update_app_notification: number;
  created_at: string;
  updated_at: string;
  login_image: string | null;
  stripe_id: string | null;
  card_brand: string | null;
  card_last_four: string | null;
  trial_ends_at: string | null;
  subscription_plan_id: number | null;
  package_type: string;
  licence_expire_on: string | null;
  is_global: number;
  admin_id: number | null;
  referral: string | null;
  status: string;
  total_users: number;
  email_verification_code: string | null;
  verified: number;
  white_label_completed: number;
  disk_allocated: number;
  duration: string;
  amount: number;
  module_id: number | null;
  free_trials: number;
  image_url: string;
  media: Media[];
}

export interface Media {
  id: number;
  model_type: string;
  model_id: number;
  uuid: string;
  collection_name: string;
  name: string;
  file_name: string;
  mime_type: string;
  disk: string;
  conversions_disk: string;
  size: number;
  manipulations: any[];
  custom_properties: any[];
  generated_conversions: any[];
  responsive_images: any[];
  order_column: number;
  created_at: string;
  updated_at: string;
  company_id: number | null;
  original_url: string;
  preview_url: string;
}

// ============================
// CATEGORY TYPES
// ============================

export interface ProductCategoryAttributes {
  name: string;
  company_id: number;
  image: string;
  products_count: number;
}

export interface ProductCategoryLink {
  self: string;
}

export interface ProductCategoryData {
  type: string;
  id: number;
  attributes: ProductCategoryAttributes;
  links: ProductCategoryLink;
}

export type CustomProductCategoryResponse = ProductCategoryData[];

// ============================
// ENUMS
// ============================

export enum CustomOrderStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
}

export enum TransactionType {
  GATEWAY = 'GATEWAY',
  MANUAL = 'MANUAL',
}

export enum TransactionStatus {
  PENDING = 'PENDING',
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
}

export enum OrderType {
  DELIVERY = 'DELIVERY',
  PICKUP = 'PICKUP',
}

export enum ComplaintStatus {
  PENDING = 'PENDING',
  RESOLVED = 'RESOLVED',
  UNRESOLVED = 'UNRESOLVED',
}

// ============================
// CUSTOM ORDER TYPES
// ============================

export interface CustomOrder {
  id: string;
  userId?: string;
  user?: User;
  status: CustomOrderStatus;
  orderItems: CustomOrderItem[];
  transaction?: Transaction;
  transactionType: TransactionType;
  type: OrderType;
  total: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryAddress?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CustomOrderItem {
  id: string;
  orderId: string;
  order?: CustomOrder;
  productId: number;
  productName?: string;
  price: number;
  quantity: number;
}

export interface CreateCustomOrderItemDto {
  productId: number;
  productName?: string;
  quantity: number;
  price: number;
}

export interface CreateCustomOrderDto {
  userId?: string;
  status?: CustomOrderStatus;
  type: OrderType;
  transactionType: TransactionType;
  total?: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryAddress?: string;
  senderAcctName?: string;
  senderAcctNumber?: string;
  bankName?: string;
  items?: CreateCustomOrderItemDto[];
}

// ============================
// ORDER WITH PRODUCTS TYPES
// ============================

export interface CustomOrderProductItem {
  product: ProductDetailResponse["data"];
  quantity: number;
  price: number;
  subtotal: number;
}

export interface CustomOrderWithProductsResponse {
  orderId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  total: number;
  items: CustomOrderProductItem[];
  createdAt: Date;
  status: string;
}

// ============================
// TRANSACTION TYPES
// ============================

export interface Transaction {
  id: string;
  customOrderId: string;
  customOrder?: CustomOrder;
  reference: string;
  amount: number;
  status: TransactionStatus;
  senderAcctName?: string;
  senderAcctNumber?: string;
  bankName?: string;
  createdAt: string;
}

export interface PaystackResponse {
  url: string;
  reference: string;
}

// ============================
// COMPLAINT TYPES
// ============================

export interface Complaint {
  id: string;
  userId: string;
  user?: User;
  subject: string;
  message: string;
  status: 'PENDING' | 'RESOLVED' | 'UNRESOLVED';
  createdAt: string;
  updatedAt: string;
}

export interface CreateComplaintDto {
  userId: string;
  subject: string;
  message: string;
}

// ============================
// CART TYPES (LocalStorage)
// ============================

export interface CartItem {
  productId: number;
  productName?: string;
  quantity: number;
  price: number;
}

// ============================
// API RESPONSE TYPES
// ============================

export interface ApiResponse<T = any> {
  data?: T;
  message?: string;
  error?: string;
}
