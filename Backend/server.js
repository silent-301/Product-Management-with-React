require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String },
  thumbnail: { type: String },
  description: { type: String },
  rating: { type: Number, default: 0 },
  stock: { type: Number, default: 0 },
  brand: { type: String },
  createdAt: { type: Date, default: Date.now }
});

const Product = mongoose.model('Product', productSchema);

// Create
app.post('/Product', async (req, res) => {
  try {
    const { title, price, category, thumbnail, description, rating, stock, brand } = req.body;
    const newProduct = new Product({
      title,
      price,
      category,
      thumbnail,
      description,
      rating,
      stock,
      brand
    });

    const savedProduct = await newProduct.save();
    res.status(201).json({ message: "New Product Added", product: savedProduct });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Read all
app.get('/Product', async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json({ message: "Data Retrieved", data: products });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get By ID
app.get('/Product/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ message: "Product fetched successfully", data: product });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update
app.patch('/Product/:id', async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });
    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ message: "Updated Successfully", data: updatedProduct });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete
app.delete('/Product/:id', async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) {
      return res.status(404).json({ message: "Product Not Found" });
    }
    res.status(200).json({ message: "Product Deleted Successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

const Port = 3000;
app.listen(Port, () => {
  console.log(`Server is running on http://localhost:${Port}`);
});