const dotenv = require('dotenv');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const User = require('../models/User');
const connectDB = require('../config/db');

dotenv.config();
connectDB();

const products = [
  {
    name: 'Classic White T-Shirt',
    description: 'A soft, breathable 100% cotton t-shirt for everyday wear.',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
    category: 'Men',
    price: 499,
    countInStock: 25,
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: 'Denim Jacket',
    description: 'Vintage-style denim jacket with a comfortable regular fit.',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
    category: 'Men',
    price: 1999,
    countInStock: 15,
    sizes: ['M', 'L', 'XL'],
  },
  {
    name: 'Floral Summer Dress',
    description: 'Lightweight floral dress, perfect for summer outings.',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500',
    category: 'Women',
    price: 1299,
    countInStock: 20,
    sizes: ['S', 'M', 'L'],
  },
  {
    name: "Women's Slim Fit Jeans",
    description: 'Stretchable slim fit denim jeans for everyday comfort.',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500',
    category: 'Women',
    price: 1599,
    countInStock: 18,
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: "Kids Cartoon Print Hoodie",
    description: 'Warm and cozy hoodie with a fun cartoon print for kids.',
    image: 'https://images.unsplash.com/photo-1519278409-1f56fdda7fe5?w=500',
    category: 'Kids',
    price: 899,
    countInStock: 30,
    sizes: ['S', 'M'],
  },
  {
    name: 'Kids Casual Shorts',
    description: 'Comfortable cotton shorts for active kids.',
    image: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=500',
    category: 'Kids',
    price: 499,
    countInStock: 22,
    sizes: ['S', 'M'],
  },
  {
    name: 'Leather Belt',
    description: 'Genuine leather belt with a classic buckle.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
    category: 'Accessories',
    price: 699,
    countInStock: 40,
    sizes: ['M', 'L'],
  },
  {
    name: 'Wool Beanie',
    description: 'Warm knitted beanie, one size fits most.',
    image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=500',
    category: 'Accessories',
    price: 399,
    countInStock: 35,
    sizes: ['One Size'],
  },
];

const importData = async () => {
  try {
    await Product.deleteMany();

    await Product.insertMany(products);

    const adminExists = await User.findOne({ email: 'admin@example.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123',
        isAdmin: true,
      });
      console.log('Admin user created -> email: admin@example.com / password: admin123');
    }

    console.log('Sample product data imported successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
