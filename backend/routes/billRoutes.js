import express from "express";
import { generateBill } from "../controllers/billsControllers.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:id", protect,  generateBill);

export default router;
