// fake-data-generator.js
// Run with: node fake-data-generator.js
// Generates 5000 fake Indian restaurants and 5000 fake Indian hotels with Indian-themed names
// Posts to Strapi API at http://localhost:1337/api/bussiness-details
// Uses direct Unsplash URLs for bussinessimage (string field)
// Processes entries in batches to avoid overwhelming the server
// Uses @faker-js/faker for fake data and axios for HTTP requests

const { faker } = require('@faker-js/faker');
const axios = require('axios');

// Configuration
const API_BASE = 'http://localhost:1337/api/bussiness-details';
const NUM_ENTRIES_PER_TYPE = 5000; // 5000 hotels, 5000 restaurants
const BATCH_SIZE = 100; // Process 100 entries per batch
const BATCH_DELAY_MS = 1000; // 1-second delay between batches
const STRAPI_TOKEN = process.env.STRAPI_TOKEN || ''; // Add your Strapi API token here if required

// Indian cities for addresses and name variety
const indianCities = [
  'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad',
  'Jaipur', 'Lucknow', 'Coimbatore', 'Indore', 'Kochi', 'Nagpur', 'Surat', 'Vadodara',
  'Bhopal', 'Patna', 'Goa', 'Udaipur', 'Amritsar', 'Varanasi', 'Madurai', 'Guwahati'
];

// Indian-themed name components
const indianPrefixes = [
  'Taj', 'Saffron', 'Spice', 'Gulab', 'Moti', 'Chandni', 'Raj', 'Maharaja', 'Nawab', 'Sagar',
  'Amar', 'Shanti', 'Krishna', 'Vijay', 'Anand', 'Biryani', 'Masala', 'Darbar', 'Punjab', 'Mughlai',
  'Kerala', 'Tandoor', 'Ganga', 'Yamuna', 'Surya', 'Chennai', 'Bengal', 'Maratha', 'Jodha', 'Akbar',
  'Nizam', 'Dilli', 'Rajasthan', 'Gujarat', 'Himalaya', 'Lotus', 'Peacock', 'Mango', 'Sandal', 'Rose'
];
const hotelSuffixes = [
  'Palace', 'Resorts', 'Inn', 'Haveli', 'Bhavan', 'Villa', 'Heritage', 'Mansion', 'Retreat', 'Lodge',
  'Gardens', 'Towers', 'Plaza', 'Court', 'Residency', 'Fort', 'Oasis', 'Gateway', 'Heights', 'Grande'
];
const restaurantSuffixes = [
  'Bhavan', 'Dhaba', 'Grill', 'Kitchen', 'Tadka', 'Café', 'Corner', 'Spice', 'Taste', 'Eatery',
  'Tandoor', 'Curry', 'Naan', 'Masala', 'Flavors', 'Dine', 'Bistro', 'House', 'Junction', 'Platter'
];

// Function to generate Indian business name
function generateIndianBusinessName(type) {
  const prefix = faker.helpers.arrayElement(indianPrefixes);
  const suffix = type === 'restaurant' ? faker.helpers.arrayElement(restaurantSuffixes) : faker.helpers.arrayElement(hotelSuffixes);
  const includeCity = faker.datatype.boolean(0.3); // 30% chance to include city name
  const city = includeCity ? faker.helpers.arrayElement(indianCities) : '';
  return `${prefix}${city ? ' ' + city : ''} ${suffix} ${type.charAt(0).toUpperCase() + type.slice(1)}`.trim();
}

// Function to generate fake timings
function generateTimings() {
  const startHour = faker.number.int({ min: 8, max: 12 });
  const endHour = startHour + faker.number.int({ min: 6, max: 14 });
  return `${startHour}:00 AM - ${endHour % 24}:00 ${endHour >= 12 ? 'PM' : 'AM'}`;
}

// Function to generate fake GST number (format: XXAAAAA0000A1Z5)
function generateGST() {
  const stateCode = faker.number.int({ min: 1, max: 37 }).toString().padStart(2, '0');
  const alpha = faker.string.alpha({ length: 5, casing: 'upper' });
  const digits = faker.number.int({ min: 100000, max: 999999 }).toString();
  const suffix = faker.string.alpha({ length: 1, casing: 'upper' }) + faker.number.int({ min: 1, max: 9 }) + faker.string.alpha({ length: 1, casing: 'upper' });
  return `${stateCode}${alpha}${digits}${suffix}`;
}

// Function to generate fake address
function generateAddress() {
  const city = faker.helpers.arrayElement(indianCities);
  return `${faker.location.streetAddress()}, ${city}, ${faker.location.zipCode('######')}, India`;
}

// Function to generate image URL
function generateImageUrl(type) {
  const keyword = type === 'restaurant' ? 'indian-food,restaurant' : 'hotel,indian';
  return `https://source.unsplash.com/random/640x480/?${keyword}&sig=${Date.now()}`; // Add timestamp to avoid caching
}

// Function to delay execution
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Generate and post data for a given type in batches
async function generateAndPost(type) {
  console.log(`Generating ${NUM_ENTRIES_PER_TYPE} fake ${type}s...`);

  for (let batch = 0; batch < Math.ceil(NUM_ENTRIES_PER_TYPE / BATCH_SIZE); batch++) {
    const start = batch * BATCH_SIZE;
    const end = Math.min(start + BATCH_SIZE, NUM_ENTRIES_PER_TYPE);
    console.log(`Processing ${type} batch ${batch + 1} (${start + 1} to ${end})...`);

    for (let i = start; i < end; i++) {
      const fakeData = {
        data: {
          bussinessname: generateIndianBusinessName(type),
          bussinesstiming: generateTimings(),
          bussinesscontact: faker.phone.number('+91##########'),
          bussinessgstno: generateGST(),
          bussinessaddress: generateAddress(),
          bussinesstype: type,
          bussinessimage: generateImageUrl(type)
        }
      };

      try {
        const headers = {
          'accept': 'application/json',
          'Content-Type': 'application/json'
        };
        if (STRAPI_TOKEN) {
          headers['Authorization'] = `Bearer ${STRAPI_TOKEN}`;
        }

        const response = await axios.post(API_BASE, fakeData, { headers });
        console.log(`✅ Posted ${type} #${i + 1}: ${fakeData.data.bussinessname} (ID: ${response.data.data.id})`);
      } catch (error) {
        console.error(`❌ Error posting ${type} #${i + 1}:`, error.response?.data?.error || error.message);
        console.error('Payload sent:', JSON.stringify(fakeData, null, 2));
      }
    }

    // Delay between batches to avoid overwhelming the server
    if (end < NUM_ENTRIES_PER_TYPE) {
      console.log(`Waiting ${BATCH_DELAY_MS}ms before next batch...`);
      await delay(BATCH_DELAY_MS);
    }
  }
}

// Main execution
async function main() {
  try {
    // Test API connectivity with a GET request
    const headers = { 'accept': 'application/json' };
    if (STRAPI_TOKEN) {
      headers['Authorization'] = `Bearer ${STRAPI_TOKEN}`;
    }
    await axios.get(API_BASE, { headers });
    console.log('✅ Connected to Strapi API');

    // Generate data for restaurants and hotels
    await generateAndPost('restaurant');
    await generateAndPost('hotel');
    console.log('🎉 Fake data generation complete! Check your Strapi admin panel.');
  } catch (error) {
    console.error('❌ Failed to connect to Strapi API:', error.response?.data?.error || error.message);
    console.log('Please ensure Strapi is running at http://localhost:1337 and the bussiness-details collection exists.');
  }
}

main().catch(console.error);