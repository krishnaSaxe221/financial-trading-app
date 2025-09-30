import Transaction from "../models/Transaction.js";
import Product from "../models/Product.js";
import User from "../models/User.js";

export const buyProduct = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const { productId, units } = req.body;
    if (!productId || !units || units <= 0) return res.status(400).json({ message: "Invalid input" });

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const total = product.pricePerUnit * units;
    if (user.walletBalance < total) return res.status(400).json({ message: "Insufficient wallet balance" });

    user.walletBalance -= total;
    await user.save();

    const tx = await Transaction.create({
      user: user._id,
      product: product._id,
      units,
      pricePerUnit: product.pricePerUnit,
      total,
      type: "BUY"
    });

    res.status(201).json({ message: "Purchase successful", transaction: tx });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Transaction failed" });
  }
};

export const getTransactions = async (req, res) => {
  try {
    const txs = await Transaction.find({ user: req.user._id }).populate("product");
    res.json(txs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch transactions" });
  }
};
