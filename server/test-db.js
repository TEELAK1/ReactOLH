const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const mongoose = require('mongoose');

const uri = process.env.MONGO_URI;

console.log("---------------------------------------------------");
console.log("Testing MongoDB Connection...");
// Mask password for display
const maskedUri = uri.replace(/:([^:@]+)@/, ':****@');
console.log(`Target: ${maskedUri}`);
console.log("---------------------------------------------------");

if (!uri) {
    console.error("❌ Error: MONGO_URI is not defined in .env file");
    process.exit(1);
}

mongoose.connect(uri)
    .then(() => {
        console.log("✅ SUCCESS: Connected to MongoDB Atlas!");
        console.log("Your credentials are correct.");
        console.log("---------------------------------------------------");
        process.exit(0);
    })
    .catch(err => {
        console.error("❌ FAILED: Could not connect to MongoDB.");
        console.error(`Reason: ${err.message}`);
        console.log("---------------------------------------------------");
        console.log("Troubleshooting Tips:");
        console.log("1. Check if the username 'tilakneupane142' exists in Atlas 'Database Access'.");
        console.log("2. Verify the password is correct.");
        console.log("3. Ensure your IP is whitelisted in Atlas 'Network Access' (try 0.0.0.0/0).");
        process.exit(1);
    });
