import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

const AdminAddProduct = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('Men');
  const [price, setPrice] = useState('');
  const [countInStock, setCountInStock] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await API.post('/products', {
        name,
        description,
        image,
        category,
        price: Number(price),
        countInStock: Number(countInStock),
      });
      setSuccess('Product added successfully!');
      setTimeout(() => navigate('/'), 1000);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not add product');
    }
  };

  return (
    <div className="container narrow">
      <h2>Add New Product</h2>
      {error && <p className="error-text">{error}</p>}
      {success && <p className="success-text">{success}</p>}
      <form onSubmit={submitHandler} className="form">
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} required />

        <label>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <label>Image URL</label>
        <input value={image} onChange={(e) => setImage(e.target.value)} required />

        <label>Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Men">Men</option>
          <option value="Women">Women</option>
          <option value="Kids">Kids</option>
          <option value="Accessories">Accessories</option>
        </select>

        <label>Price (₹)</label>
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <label>Count In Stock</label>
        <input
          type="number"
          value={countInStock}
          onChange={(e) => setCountInStock(e.target.value)}
          required
        />

        <button type="submit" className="btn btn-primary full-width">
          Add Product
        </button>
      </form>
    </div>
  );
};

export default AdminAddProduct;
