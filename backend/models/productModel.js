import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "please enter the valid name"],
  },
  description: {
    type: String,
    required: [true, "please enter the product description"],
  },
  mrp: {
    type: Number,
    required: [true, "Please enter the mrp details"],
    maxLength: [7, "Price could not exceeded 7 digits"],
  },
  price: {
    type: Number,
    required: [true, "Please enter the price details"],
    maxLength: [7, "Price could not exceeded 7 digits"],
  },
  ratings: {
    type: Number,
    default: 0,
  },
  image: [
    {
      public_id: {
        type: String,
        required: [true],
      },
      url: { type: String, required: [true] },
    },
  ],
  category: {
    type: String,
    required: [true, "Please enter the product category"],
  },
  stock: {
    type: Number,
    required: [true, "Please enter the product Stock"],
    default: 1,
  },
  noOfReviews: {
    type: Number,
    default: 0,
  },
  reviews: [
    {
      user: { type: mongoose.Schema.ObjectId, ref: "User", required: true },
      avatar: { type: String },
      name: { type: String, required: true },
      rating: { type: Number, required: true },
      comment: { type: String, Srequired: true },
      createdAt: {
        type: Date,
        default: Date.now,
      },
    },
  ],
  user: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now(),
  },
});

export default mongoose.model("Product", productSchema);
