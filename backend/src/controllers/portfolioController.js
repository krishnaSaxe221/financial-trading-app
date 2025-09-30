import Transaction from "../models/Transaction.js";
import Product from "../models/Product.js";
import User from "../models/User.js";
import mongoose from "mongoose";

// GET /api/portfolio/ (protected)
export const getPortfolio = async (req, res) => {
  try {
    const userId = req.user._id;

    // fetch user's transactions
    const txs = await Transaction.find({ user: userId }).populate("product");

    // aggregate by product
    const map = new Map();
    for (const t of txs) {
      const pid = t.product._id.toString();
      if (!map.has(pid)) map.set(pid, { product: t.product, units: 0, invested: 0 });
      const entry = map.get(pid);
      if (t.type === "BUY") {
        entry.units += t.units;
        entry.invested += t.total;
      } else {
        entry.units -= t.units;
        entry.invested -= t.total;
      }
    }

    // Build portfolio items with dummy current value = units * current price
    const items = [];
    let totalInvested = 0;
    let totalCurrentValue = 0;
    for (const [pid, entry] of map.entries()) {
      const currentPrice = entry.product.pricePerUnit; // dummy: use stored price
      const currentValue = entry.units * currentPrice;
      totalInvested += entry.invested;
      totalCurrentValue += currentValue;
      items.push({
        product: entry.product,
        units: entry.units,
        invested: entry.invested,
        currentValue,
        returns: currentValue - entry.invested
      });
    }

    const user = await User.findById(userId);

    res.json({
      walletBalance: user.walletBalance,
      totalInvested,
      totalCurrentValue,
      totalReturns: totalCurrentValue - totalInvested,
      items
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to compute portfolio" });
  }
};

export const addToWatchlist = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const { productId } = req.body;
    if (!productId) return res.status(400).json({ message: "productId required" });

    if (user.watchlist.includes(productId)) return res.status(400).json({ message: "Already in watchlist" });
    user.watchlist.push(productId);
    await user.save();
    res.json({ message: "Added to watchlist", watchlist: user.watchlist });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to add watchlist" });
  }
};

export const removeFromWatchlist = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const { productId } = req.params;
    user.watchlist = user.watchlist.filter((p) => p.toString() !== productId);
    await user.save();
    res.json({ message: "Removed from watchlist", watchlist: user.watchlist });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to remove from watchlist" });
  }
};
