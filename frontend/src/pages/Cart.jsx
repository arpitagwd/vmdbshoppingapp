import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const Cart = () => {
  const { cartItems, removeFromCart, addToCart } = useContext(CartContext);
  const { userInfo } = useContext(AuthContext);
  const navigate = useNavigate();

  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handleQtyChange = (item, qty) => {
    addToCart({ _id: item.product, ...item }, Number(qty), item.size);
  };

  const handleCheckout = () => {
    if (!userInfo) {
      navigate('/login?redirect=checkout');
    } else {
      navigate('/checkout');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="container">
        <h2>Your cart is empty</h2>
        <Link to="/" className="btn btn-primary">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>Shopping Cart</h2>
      <div className="cart-layout">
        <div className="cart-items">
          {cartItems.map((item) => (
            <div className="cart-item" key={`${item.product}-${item.size}`}>
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info">
                <Link to={`/product/${item.product}`}>{item.name}</Link>
                <p>Size: {item.size}</p>
                <p>₹{item.price}</p>
              </div>
              <select
                value={item.qty}
                onChange={(e) => handleQtyChange(item, e.target.value)}
              >
                {[...Array(item.countInStock || 10).keys()].map((x) => (
                  <option key={x + 1} value={x + 1}>
                    {x + 1}
                  </option>
                ))}
              </select>
              <button
                className="link-btn danger"
                onClick={() => removeFromCart(item.product, item.size)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <p>
            Subtotal ({cartItems.reduce((acc, i) => acc + i.qty, 0)} items): ₹
            {itemsPrice.toFixed(2)}
          </p>
          <button className="btn btn-primary full-width" onClick={handleCheckout}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
