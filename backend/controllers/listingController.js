import Listing from "../models/Listing.js";

export const createListing = async (req, res) => {

  try {

    const listing = await Listing.create({
      ...req.body,
      createdBy: req.user.id
    });

    res.json(listing);

  } catch (error) {

    res.status(500).json(error.message);

  }

};


export const getListings = async (req, res) => {

  const listings = await Listing
    .find()
    .populate("createdBy", "name")
    .sort({ createdAt: -1 });

  res.json(listings);

};


export const getListingById = async (req, res) => {

  const listing = await Listing
    .findById(req.params.id)
    .populate("createdBy", "name");

  res.json(listing);

};


export const deleteListing = async (req, res) => {

  await Listing.findByIdAndDelete(req.params.id);

  res.json({ message: "Listing deleted" });

};