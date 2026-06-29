const Product = require('../models/Product');
const fs = require('fs');
const path = require('path');

// Get all products for a logged-in user
const getProducts = async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({ success: false, message: 'userId is required' });
    }

    const products = await Product.find({ userId: String(userId) }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get one product by id 
const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({ success: false, message: 'userId is required' });
    }

    const product = await Product.findOne({ _id: id, userId: String(userId) });

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.status(200).json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Add a new product for a user
const createProduct = async (req, res) => {
  try {
    const { name, price, category, company, userId } = req.body;

    if (!name || price === undefined || !category || !company || !userId) {
      return res.status(400).json({
        success: false,
        message: 'name, price, category, company, and userId are required',
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Product image is required',
      });
    }

    const product = await Product.create({
      name,
      price: Number(price),
      category,
      company,
      userId: String(userId),
      image: `/uploads/${req.file.filename}`,
    });

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Update a product 
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, category, company, userId } = req.body;

    if (!name || price === undefined || !category || !company || !userId) {
      return res.status(400).json({
        success: false,
        message: 'name, price, category, company, and userId are required',
      });
    }

    const existingProduct = await Product.findOne({
      _id: id,
      userId: String(userId),
    });

    if (!existingProduct) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const updateData = {
      name,
      price: Number(price),
      category,
      company,
    };

    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    const product = await Product.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      data: product,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Delete a product and its image file
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({ success: false, message: 'userId is required' });
    }

    const product = await Product.findOneAndDelete({
      _id: id,
      userId: String(userId),
    });

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    if (product.image) {
      const imagePath = path.join(__dirname, '../../', product.image.replace(/^\//, ''));

      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
