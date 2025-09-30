import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import { signup, login } from "../controllers/authController.js";

const router = express.Router();

// configure multer to save files to /uploads
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const upload = multer({ dest: path.join(__dirname, "..", "..", "uploads/") });

// signup (with optional KYC file)
router.post("/signup", upload.single("kycDoc"), signup);
router.post("/login", login);

export default router;
