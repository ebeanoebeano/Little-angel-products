// Import images
import babyDiaper1 from "../assets/img/products/diaper1.jpg";
import babyDiaper2 from "../assets/img/products/diaper2.jpg";
import babyWipes1 from "../assets/img/products/wipes1.jpg";
import babyWipes2 from "../assets/img/products/wipes2.jpg";
import pullUps1 from "../assets/img/products/pullup1.jpg";
import pullUps2 from "../assets/img/products/pullup2.jpg";
import adultDiaper1 from "../assets/img/products/adultDiaper1.jpg";
import adultPullUps1 from "../assets/img/products/adultDiaper2.jpg";

// Products array
export const products = [
  {
    id: 1,
    name: "Little Angel Newborn Diapers (0–5kg)",
    price: 18500,
    bestSeller: false,
    imageUrl: babyDiaper1,
    categoryId: "baby-diapers",
  },
  {
    id: 2,
    name: "Little Angel Soft Care Baby Wipes (80pcs)",
    price: 8500,
    bestSeller: false,
    imageUrl: babyWipes1,
    categoryId: "baby-wipes",
  },
  {
    id: 3,
    name: "Little Angel Jumbo Pack Baby Diapers",
    price: 22500,
    bestSeller: false,
    imageUrl: babyDiaper2,
    categoryId: "baby-diapers",
  },
  {
    id: 4,
    name: "Little Angel Toddler Pull-Ups (Medium)",
    price: 19500,
    bestSeller: false,
    imageUrl: pullUps1,
    categoryId: "pull-ups",
  },
  {
    id: 5,
    name: "Little Angel Adult Comfort Diapers",
    price: 48500,
    bestSeller: false,
    imageUrl: adultDiaper1,
    categoryId: "adult-diapers",
  },
  {
    id: 6,
    name: "Little Angel Sensitive Skin Baby Wipes",
    price: 15800,
    bestSeller: false,
    imageUrl: babyWipes2,
    categoryId: "baby-wipes",
  },
  {
    id: 7,
    name: "Little Angel Night Protection Baby Diapers",
    price: 12000,
    bestSeller: false,
    imageUrl: babyDiaper2,
    categoryId: "baby-diapers",
  },
  {
    id: 8,
    name: "Little Angel Premium Toddler Pull-Ups",
    price: 18500,
    bestSeller: true,
    imageUrl: pullUps2,
    categoryId: "pull-ups",
  },
  {
    id: 9,
    name: "Little Angel Adult Pull-Ups (Discreet Fit)",
    price: 8500,
    bestSeller: true,
    imageUrl: adultPullUps1,
    categoryId: "adult-pull-ups",
  },
  {
    id: 10,
    name: "Little Angel Ultra Absorb Baby Diapers",
    price: 22500,
    bestSeller: true,
    imageUrl: babyDiaper2,
    categoryId: "baby-diapers",
  },
  {
    id: 11,
    name: "Little Angel Aloe Vera Baby Wipes",
    price: 19500,
    bestSeller: true,
    imageUrl: babyWipes1,
    categoryId: "baby-wipes",
  },
  {
    id: 12,
    name: "Little Angel Adult Night Care Diapers",
    price: 48500,
    bestSeller: true,
    imageUrl: adultDiaper1,
    categoryId: "adult-diapers",
  },
  {
    id: 13,
    name: "Little Angel Economy Pack Baby Diapers",
    price: 15800,
    bestSeller: true,
    imageUrl: babyDiaper1,
    categoryId: "baby-diapers",
  },
  {
    id: 14,
    name: "Little Angel Adult Daily Use Pull-Ups",
    price: 12000,
    bestSeller: true,
    imageUrl: adultPullUps1,
    categoryId: "adult-pull-ups",
  },
  {
    id: 15,
    name: "Little Angel Gentle Care Baby Wipes",
    price: 24800,
    bestSeller: true,
    imageUrl: babyWipes2,
    categoryId: "baby-wipes",
  },
  {
    id: 16,
    name: "Little Angel Premium Adult Pull-Ups",
    price: 24800,
    bestSeller: true,
    imageUrl: adultPullUps1,
    categoryId: "adult-pull-ups",
  },
];

// Dummy cosmetics categories (replaces API call)
export const dummyCategories = [
  { id: "1", attributes: { name: "Baby Diapers", products_count: 428 } },
  { id: "2", attributes: { name: "Baby Wipes", products_count: 312 } },
  {
    id: "3",
    attributes: { name: "Pull-Ups & Training Pants", products_count: 189 },
  },
  { id: "4", attributes: { name: "Adult Diapers", products_count: 156 } },
  { id: "5", attributes: { name: "Adult Pull-Ups", products_count: 97 } },
  { id: "6", attributes: { name: "Sensitive Skin Care", products_count: 134 } },
  { id: "7", attributes: { name: "Bulk & Value Packs", products_count: 201 } },
  { id: "8", attributes: { name: "Newborn Essentials", products_count: 68 } },
];
