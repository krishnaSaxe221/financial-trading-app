import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getPortfolio, addToWatchlist, removeFromWatchlist } from "../controllers/portfolioController.js";

const router = express.Router();

router.get("/", protect, getPortfolio);
router.post("/watchlist", protect, addToWatchlist);
router.delete("/watchlist/:productId", protect, removeFromWatchlist);

export default router;
