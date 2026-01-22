import express from "express";
import { createService, getServices } from "../controllers/servicesControllers.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/",protect, createService);
router.get("/",protect, getServices);

export default router;
