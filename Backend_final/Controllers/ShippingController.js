const Shipping = require('../Models/Shipping');

// Save or update shipping address by email
const saveShippingAddress = async (req, res) => {
  try {
    const { name, email, phone, address, city, state, pincode } = req.body;

    // Check if all fields are provided
    if (!name || !email || !phone || !address || !city || !state || !pincode) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingAddress = await Shipping.findOne({ email });

    if (existingAddress) {
      // If the address already exists for this email, update it
      existingAddress.name = name;
      existingAddress.phone = phone;
      existingAddress.address = address;
      existingAddress.city = city;
      existingAddress.state = state;
      existingAddress.pincode = pincode;

      await existingAddress.save();
      return res.status(200).json({
        message: 'Shipping address updated successfully',
        shipping: existingAddress,
      });
    }

    // If no address exists for this email, create a new one
    const newShipping = new Shipping({
      name,
      email,
      phone,
      address,
      city,
      state,
      pincode,
    });

    await newShipping.save();
    res.status(201).json({
      message: 'Shipping address saved successfully',
      shipping: newShipping,
    });
  } catch (error) {
    console.error('Shipping error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all shipping addresses
const getAllShippingAddresses = async (req, res) => {
  try {
    const shippingAddresses = await Shipping.find();

    if (shippingAddresses.length === 0) {
      return res.status(404).json({ message: 'No shipping addresses found' });
    }

    res.status(200).json(shippingAddresses);
  } catch (error) {
    console.error('Error fetching shipping addresses:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get shipping address by email
const getShippingAddressByEmail = async (req, res) => {
  try {
    const { email } = req.params;

    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    const shippingAddress = await Shipping.findOne({ email });

    if (!shippingAddress) {
      return res.status(404).json({ message: 'No shipping address found for this email' });
    }

    res.status(200).json(shippingAddress);
  } catch (error) {
    console.error('Error fetching shipping address:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update shipping address by ID
const updateShippingAddress = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, address, city, state, pincode } = req.body;

    if (!name || !email || !phone || !address || !city || !state || !pincode) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const updatedShipping = await Shipping.findByIdAndUpdate(
      id,
      { name, email, phone, address, city, state, pincode },
      { new: true }
    );

    if (!updatedShipping) {
      return res.status(404).json({ message: 'Shipping address not found' });
    }

    res.status(200).json({
      message: 'Shipping address updated successfully',
      shipping: updatedShipping,
    });
  } catch (error) {
    console.error('Error updating shipping address:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete shipping address by ID
const deleteShippingAddress = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedShipping = await Shipping.findByIdAndDelete(id);

    if (!deletedShipping) {
      return res.status(404).json({ message: 'Shipping address not found' });
    }

    res.status(200).json({ message: 'Shipping address deleted successfully' });
  } catch (error) {
    console.error('Error deleting shipping address:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  saveShippingAddress,
  getShippingAddressByEmail,
  updateShippingAddress,
  deleteShippingAddress,
  getAllShippingAddresses, // Export the new function
};
