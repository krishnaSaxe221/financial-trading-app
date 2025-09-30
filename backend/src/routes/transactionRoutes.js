import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { buyProduct, getTransactions } from "../controllers/transactionController.js";

const router = express.Router();

router.post("/buy", protect, buyProduct);
router.get("/", protect, getTransactions);

export default router;
