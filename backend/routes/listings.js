import express from "express";
import {
  createListing,
  getListings,
  getListingById,
  deleteListing
} from "../controllers/listingController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getListings);
router.get("/:id", getListingById);

router.post("/", protect, createListing);
router.delete("/:id", protect, deleteListing);

export default router;