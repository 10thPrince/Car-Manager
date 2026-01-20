import express from "express"
import { getCars, insertCar } from "../controllers/carsControllers.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post('/create',protect, insertCar)
router.get('/',protect, getCars)

export default router