import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    panNumber: { type: String, required: true },
    kycDoc: { type: String }, // file path of uploaded doc
    walletBalance: { type: Number, default: 100000 },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
