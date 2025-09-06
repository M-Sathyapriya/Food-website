const express = require("express");
const router = express.Router();

// Import controller functions
const {
  saveShippingAddress,
  getShippingAddressByEmail,
  updateShippingAddress,
  deleteShippingAddress,
  getAllShippingAddresses,
} = require("../Controllers/ShippingController");

// POST /api/shipping - Create or update shipping address by email
router.post("/", saveShippingAddress);

// GET /api/shipping/email/:email - Get shipping address by email
router.get("/email/:email", getShippingAddressByEmail);

// PUT /api/shipping/:id - Update shipping address by shipping document ID
router.put("/:id", updateShippingAddress);

// DELETE /api/shipping/:id - Delete shipping address by ID
router.delete("/:id", deleteShippingAddress);

// GET /api/shipping - Get all shipping addresses
router.get("/", getAllShippingAddresses); // New route to fetch all shipping addresses

module.exports = router;
