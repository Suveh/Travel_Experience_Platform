import express from "express";
import Listing from "../models/Listing.js";

const router = express.Router();

// CREATE LISTING
router.post("/", async (req, res) => {
  try {
    const listing = await Listing.create(req.body);
    res.json(listing);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

// GET ALL LISTINGS (PUBLIC FEED)
router.get("/", async (req, res) => {
  try {
    const listings = await Listing
      .find()
      .populate("createdBy", "name")
      .sort({ createdAt: -1 });

    res.json(listings);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

// GET LISTING BY ID
router.get("/:id", async (req, res) => {
  try {
    const listing = await Listing
      .findById(req.params.id)
      .populate("createdBy", "name");

    res.json(listing);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

// DELETE LISTING
router.delete("/:id", async (req, res) => {

  try {

    await Listing.findByIdAndDelete(req.params.id);

    res.json({ message: "Listing deleted successfully" });

  } catch (err) {

    res.status(500).json(err.message);

  }

});

export default router;