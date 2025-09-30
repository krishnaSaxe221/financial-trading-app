import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, default: "Stock" },
    pricePerUnit: { type: Number, required: true },
    metric: { type: String }, // e.g., "P/E: 18.5"
    description: { type: String },
    symbol: { type: String }
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
