const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
const mongoUrl = process.env.MONGO_URL || "mongodb://localhost:27017/capstone";
mongoose.connect(mongoUrl)
  .then(() => console.log("Mongo Connected"))
  .catch(err => console.error("Mongo Error:", err));

// Dealer Schema
const dealerSchema = new mongoose.Schema({
  name: String,
  city: String,
  state: String,
  address: String,
});

// Review Schema
const reviewSchema = new mongoose.Schema({
  dealerId: String,
  user: String,
  content: String
});

const Dealer = mongoose.model("Dealer", dealerSchema);
const Review = mongoose.model("Review", reviewSchema);

// Seed Route
app.get("/api/seed", async (req, res) => {
  await Dealer.deleteMany({});
  await Review.deleteMany({});

  const dealers = await Dealer.insertMany([
    { name: "Alpha Motors", city: "Kansas City", state: "KS", address: "101 North Street" },
    { name: "Beta Cars", city: "Wichita", state: "KS", address: "202 East Avenue" },
    { name: "Gamma Autos", city: "Dallas", state: "TX", address: "500 West Road" }
  ]);

  await Review.insertMany([
    { dealerId: dealers[0]._id.toString(), user: "John", content: "Great service!" },
    { dealerId: dealers[0]._id.toString(), user: "Alice", content: "Very friendly staff!" }
  ]);

  res.json({ status: "seeded" });
});

// Get all dealerships
app.get("/api/dealerships", async (req, res) => {
  const { state } = req.query;
  const filter = state ? { state } : {};
  const dealers = await Dealer.find(filter);
  res.json(dealers);
});

// Get dealer details
app.get("/api/dealers/:id", async (req, res) => {
  const dealer = await Dealer.findById(req.params.id);
  res.json(dealer);
});

// Get reviews for dealer
app.get("/api/reviews", async (req, res) => {
  const dealerId = req.query.dealerId;
  const reviews = await Review.find({ dealerId });
  res.json(reviews);
});

const PORT = process.env.PORT || 4001;
app.listen(PORT, () => console.log(`Express API running on port ${PORT}`));
