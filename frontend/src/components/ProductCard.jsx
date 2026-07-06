import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <Link to={`/product/${product._id}`} className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <p className="product-price">₹{product.price}</p>
        {product.countInStock === 0 && (
          <span className="out-of-stock">Out of stock</span>
        )}
      </div>
    </Link>
  );
};

export default ProductCard;
