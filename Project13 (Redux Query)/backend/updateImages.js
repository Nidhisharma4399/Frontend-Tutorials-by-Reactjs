// scripts/updateImages.js
import fetch from "node-fetch"; // npm install node-fetch@2

const API_URL = "http://localhost:1337/api/bussiness-details";
const PAGE_SIZE = 100; // how many entries to update per batch
const PLACEHOLDER_IMAGE = "https://content.jdmagicbox.com/comp/ranchi/l2/0651px651.x651.120616141140.k4l2/catalogue/the-royal-retreat-booti-ranchi-hotels-s3q9ei9ru6-250.jpg"; // change as needed

async function run() {
  let page = 1;
  let totalUpdated = 0;

  while (true) {
    // 1. Fetch a page of entries
    const res = await fetch(`${API_URL}?pagination[page]=${page}&pagination[pageSize]=${PAGE_SIZE}`);
    const data = await res.json();

    if (!data.data || data.data.length === 0) break;

    // 2. Loop entries and update their image
    for (const entry of data.data) {
      const id = entry.id;

      await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data: {
            bussinessimage: `${PLACEHOLDER_IMAGE}?random=${id}`, // unique image per entry
          },
        }),
      });

      totalUpdated++;
      console.log(`Updated entry ${id}`);
    }

    page++;
  }

  console.log(`✅ Done! Updated ${totalUpdated} entries.`);
}

run().catch(console.error);
