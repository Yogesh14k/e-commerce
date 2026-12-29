import app from "./app.js";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import { v2 as cloudinary } from "cloudinary";
dotenv.config({ path: "backend/config/config.env" });
const PORT = process.env.PORT || 3000;

connectDB();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET, // Click 'View API Keys' above to copy your API secret
});

app.listen(PORT, () => {
  console.log(`The server is running on http://localhost:${PORT}`);
});
