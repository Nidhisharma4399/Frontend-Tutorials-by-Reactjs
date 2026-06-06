// seedRestaurants.js
import fetch from "node-fetch";  // npm install node-fetch@2
import { faker } from "@faker-js/faker";

const API_URL = "http://localhost:1337/api/bussinessdetails";
const TOTAL = 20000;   // total entries
const BATCH_SIZE = 990; // how many to insert per batch

// Generate one fake restaurant object
function generateRestaurant() {
  return {
    bussinessname: faker.company.name() + " Restaurant",
    bussinessaddress: faker.location.streetAddress() + ", " + faker.location.city(),
    bussinesstiming: faker.helpers.arrayElement([
      "Open until 11 PM",
      "Open 24 hrs",
      "Open until 10 PM",
      "Open until Midnight"
    ]),
    bussinesscontact: faker.phone.number(),
    bussinessgstno: faker.string.numeric(11),
    bussinesstype: "Restaurant",   // fixed type
  };
}

// Post one batch to Strapi
async function postBatch(batch) {
  const requests = batch.map((item) =>
    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: item }),
    })
  );

  await Promise.all(requests);
  console.log(`✅ Inserted batch of ${batch.length}`);
}

// Main function
(async () => {
  for (let i = 0; i < TOTAL; i += BATCH_SIZE) {
    const batch = [];
    for (let j = 0; j < BATCH_SIZE; j++) {
      batch.push(generateRestaurant());
    }
    await postBatch(batch);
  }
  console.log("🎉 Done! Inserted " + TOTAL + " fake restaurants.");
})();
