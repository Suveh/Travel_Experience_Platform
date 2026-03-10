import mongoose from "mongoose";

const ListingSchema = new mongoose.Schema(
  {
    title: String,
    location: String,
    imageUrl: String,
    description: String,
    price: Number,
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Listing", ListingSchema);