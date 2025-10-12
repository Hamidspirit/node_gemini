import fs from 'fs';

// NOTE: This file is for loading and exporting the FAQ data
// Basically, it reads the JSON file and exports the data for use in other modules
// This is  adatabase layer abstraction and it can be replaced with a real database in the future

// Load FAQ data
let faq_data;
try {
  faq_data = JSON.parse(fs.readFileSync('faq.json', 'utf8'));
} catch (error) {
  console.error('Error loading FAQ data:', error);
  process.exit(1);
}

export { faq_data as data };
