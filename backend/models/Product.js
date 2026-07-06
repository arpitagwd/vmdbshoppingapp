const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true }, // image URL
    category: {
      type: String,
      required: true,
      enum: ['Men', 'Women', 'Kids', 'Accessories'],
    },
    sizes: { type: [String], default: ['S', 'M', 'L', 'XL'] },
    price: { type: Number, required: true, default: 0 },
    countInStock: { type: Number, required: true, default: 0 },
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
