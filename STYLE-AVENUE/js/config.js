// RapidAPI Configuration - the ONLY file where you paste API details.
// Warning: visitors can read this file. Never upload or share it with a real key.

const API_KEY = "ab3b7f0b2cmsh64bd7c03f5386a8p19edfcjsn33bed6250d19";

const API_HOST = "h-m-hennes-mauritz.p.rapidapi.com";

// API Endpoints (copy each full URL from its RapidAPI code snippet)
const API_ENDPOINTS = {
  searchProducts: "/search?query=jacket",
  searchSuggestions: "/search/suggestions?query=jack",
  productDescription: "/product/description?productId=1258254001",
  countryCodes: "/country/codes",
  similarProducts: "/product/similar?productId=1361546003",
  productReviewSummary: "/product/review/summary?sku=1258254001002",
  categories: "/categories",
  newArrivals: "/product/new-arrivals?page=1&perPage=22"
};
