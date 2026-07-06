import { useState, useEffect } from 'react';
import API from '../api/axios';
import ProductCard from '../components/ProductCard';

const categories = ['All', 'Men', 'Women', 'Kids', 'Accessories'];

const Home = () => {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('All');
  const [keyword, setKeyword] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = {};
        if (category !== 'All') params.category = category;
        if (keyword) params.keyword = keyword;

        const { data } = await API.get('/products', { params });
        setProducts(data);
        setError('');
      } catch (err) {
        setError('Could not load products. Is the backend running?');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category, keyword]);

  return (
    <div className="container">
      <div className="hero">
        <h1>New Season, New You</h1>
        <p>Discover clothing that fits your style.</p>
      </div>

      <div className="filters">
        <div className="category-filters">
          {categories.map((c) => (
            <button
              key={c}
              className={`chip ${category === c ? 'chip-active' : ''}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <input
          type="text"
          placeholder="Search products..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="search-input"
        />
      </div>

      {loading && <p>Loading products...</p>}
      {error && <p className="error-text">{error}</p>}

      <div className="product-grid">
        {!loading && products.length === 0 && <p>No products found.</p>}
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Home;
