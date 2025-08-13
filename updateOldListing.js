// scripts/updateOldListings.js
const mongoose = require("mongoose");
const axios = require("axios");
const Listing = require("./models/listing.js"); // adjust if your model path is different

// 1. Connect to DB
mongoose.connect("mongodb://127.0.0.1:27017/wanderlust")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log("MongoDB Connection Error:", err));

// 2. Function to update missing geometry
async function updateOldListings() {
    try {
        const listings = await Listing.find({});
           

        console.log(`Found ${listings.length} listings without coordinates.`);

        for (let listing of listings) {
            if (listing.location) {
                try {
                    // Call OSM Nominatim API
                    const geoRes = await axios.get("https://nominatim.openstreetmap.org/search", {
                        params: {
                            q: listing.location,
                            format: "json",
                            limit: 1
                        },
                        headers: {
                            "User-Agent": "WanderlustApp/1.0 (navyasolanki301@gmail.com)"
                        }
                    });

                    if (geoRes.data.length > 0) {
                        const lon = parseFloat(geoRes.data[0].lon);
                        const lat = parseFloat(geoRes.data[0].lat);

                        listing.geometry = {
                            type: "Point",
                            coordinates: [lon, lat]
                        };

                        await listing.save();
                        console.log(`Updated: ${listing.title} (${listing.location})`);
                    } else {
                        console.warn(`No coordinates found for: ${listing.title} (${listing.location})`);
                    }
                } catch (err) {
                    console.error(`Failed to update ${listing.title}:`, err.message);
                }
            } else {
                console.warn(` Skipping ${listing.title} — No location set`);
            }
        }
    } catch (err) {
        console.error("Error updating listings:", err);
    } finally {
        mongoose.connection.close();
        console.log("MongoDB Connection Closed");
    }
}

// 3. Run the updater
updateOldListings();

