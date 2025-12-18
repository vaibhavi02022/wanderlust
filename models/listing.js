const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
    type: String,
    default:
      "https://www.google.com/imgres?q=unsplash&imgurl=https%3A%2F%2Fplus.unsplash.com%2Fpremium_photo-1680994646651-bb647d9ff008%3Ffm%3Djpg%26q%3D60%26w%3D3000%26ixlib%3Drb-4.1.0%26ixid%3DM3wxMjA3fDB8MHxzZWFyY2h8MXx8dmFjYW5jZXN8ZW58MHx8MHx8fDA%253D&imgrefurl=https%3A%2F%2Funsplash.com%2Fs%2Fphotos%2Fvacances&docid=wsw5Z_NbJxcu5M&tbnid=7eD0aZrBjnsMMM&vet=12ahUKEwj_0N3bo5iOAxVCZfUHHTsfJXQQM3oECEwQAA..i&w=3000&h=1688&hcb=2&ved=2ahUKEwj_0N3bo5iOAxVCZfUHHTsfJXQQM3oECEwQAA",
    set: (v) =>
      v === ""
        ? "https://www.google.com/imgres?q=unsplash&imgurl=https%3A%2F%2Fplus.unsplash.com%2Fpremium_photo-1680994646651-bb647d9ff008%3Ffm%3Djpg%26q%3D60%26w%3D3000%26ixlib%3Drb-4.1.0%26ixid%3DM3wxMjA3fDB8MHxzZWFyY2h8MXx8dmFjYW5jZXN8ZW58MHx8MHx8fDA%253D&imgrefurl=https%3A%2F%2Funsplash.com%2Fs%2Fphotos%2Fvacances&docid=wsw5Z_NbJxcu5M&tbnid=7eD0aZrBjnsMMM&vet=12ahUKEwj_0N3bo5iOAxVCZfUHHTsfJXQQM3oECEwQAA..i&w=3000&h=1688&hcb=2&ved=2ahUKEwj_0N3bo5iOAxVCZfUHHTsfJXQQM3oECEwQAA"
        : v,
  },
  price: Number,
  location: String,
  country: String,
  category: String, // ✅ Add this line for filtering
  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: "Review",
    },
  ],
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
});

listingSchema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    await Review.deleteMany({ _id: { $in: listing.reviews } });
  }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
