/**
 * Run: npm run seed
 * This script will add 4 sample products if they don't exist.
 */
import dotenv from "dotenv";
dotenv.config();
import connectDB from "../config/db.js";
import Product from "../models/Product.js";

const products = [
  { name: "Acme Corp", category: "Stock", pricePerUnit: 1250, metric: "P/E: 18.5", symbol: "ACME", description: "Large cap software co." },
  { name: "BlueOcean Fund", category: "Mutual Fund", pricePerUnit: 112.5, metric: "AUM: 1200 Cr", symbol: "BOF", description: "Balanced fund." },
  { name: "GreenEnergy Ltd", category: "Stock", pricePerUnit: 650, metric: "P/E: 25.3", symbol: "GEL", description: "Renewable energy co." },
  { name: "Prime Infra", category: "Stock", pricePerUnit: 230, metric: "P/E: 12.1", symbol: "PIN", description: "Infrastructure company." }
];

const seed = async () => {
  await connectDB();
  for (const p of products) {
    const existing = await Product.findOne({ name: p.name });
    if (!existing) {
      await Product.create(p);
      console.log("Seeded:", p.name);
    } else {
      console.log("Already exists:", p.name);
    }
  }
  process.exit(0);
};

seed();
