import express from "express";
import {
  createServiceRecord,
  getServiceRecords,
  updateServiceRecord,
  deleteServiceRecord
} from "../controllers/serviceRecordController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createServiceRecord);
router.get("/", protect, getServiceRecords);
router.put("/:id", protect, updateServiceRecord);
router.delete("/:id", protect, deleteServiceRecord);

export default router;
