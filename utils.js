import { data as faq_data } from './models.js';

// Function to get all categories
function getAllCategories() {
  return faq_data.categories.map(c => c.category);
}
// console.log(getAllCategories());

// Function to find a category by its name
// Function to get FAQ data for a specific category
function getFaqByCategory(categoryName) {
  const category = faq_data.categories.find(c => c.category === categoryName);
  return category || null;
}

// Example usage:
const categoryName = "پیامک‌ها و اطلاع‌رسانی‌ها"; // your target category
const result = getFaqByCategory(categoryName);

// NOTE: This code is for testing purposses only
// if (result) {
//   console.log("✅ Found category:");
//   console.log(result);
// } else {
//   console.log("❌ Category not found.");
// }

// This is hardcoded list of categories it SHOULD be dynamic
const faq_categories = ["شروع کار با زیباکس", "مدیریت حساب کاربری", "پیامک‌ها و اطلاع‌رسانی‌ها", "امنیت و حریم خصوصی", "پرداخت و صورتحساب", "ویژگی‌ها و عملکردها", "مشکلات فنی", "بازخورد و پیشنهادات", "سیاست‌ها و مقررات"];

export { faq_categories, getFaqByCategory, getAllCategories };