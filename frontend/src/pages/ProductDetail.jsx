import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { CartContext } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState('');
  const [error, setError] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await API.get(`/products/${id}`);
        setProduct(data);
        setSize(data.sizes?.[0] || '');
      } catch (err) {
        setError('Product not found.');
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, Number(qty), size);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  if (error) return <div className="container"><p className="error-text">{error}</p></div>;
  if (!product) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        &larr; Back
      </button>
      <div className="product-detail">
        <img src={product.image} alt={product.name} className="product-detail-image" />
        <div className="product-detail-info">
          <span className="product-category">{product.category}</span>
          <h2>{product.name}</h2>
          <p className="product-detail-price">₹{product.price}</p>
          <p className="product-description">{product.description}</p>

          <div className="form-row">
            <label>Size</label>
            <select value={size} onChange={(e) => setSize(e.target.value)}>
              {product.sizes.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <label>Quantity</label>
            <select value={qty} onChange={(e) => setQty(e.target.value)}>
              {[...Array(Math.min(product.countInStock, 10)).keys()].map((x) => (
                <option key={x + 1} value={x + 1}>
                  {x + 1}
                </option>
              ))}
            </select>
          </div>

          <p className="stock-status">
            {product.countInStock > 0
              ? `In Stock (${product.countInStock} left)`
              : 'Out of Stock'}
          </p>

          <button
            className="btn btn-primary"
            disabled={product.countInStock === 0}
            onClick={handleAddToCart}
          >
            {added ? 'Added ✓' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
