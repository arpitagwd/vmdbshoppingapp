import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { CartContext } from '../context/CartContext';

const Checkout = () => {
  const { cartItems, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [error, setError] = useState('');
  const [placing, setPlacing] = useState(false);

  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shippingPrice = itemsPrice > 999 ? 0 : 60;
  const totalPrice = itemsPrice + shippingPrice;

  const placeOrder = async (e) => {
    e.preventDefault();
    setError('');
    setPlacing(true);
    try {
      const orderItems = cartItems.map((item) => ({
        name: item.name,
        qty: item.qty,
        size: item.size,
        image: item.image,
        price: item.price,
        product: item.product,
      }));

      const { data } = await API.post('/orders', {
        orderItems,
        shippingAddress: { address, city, postalCode, country },
        paymentMethod,
        itemsPrice,
        shippingPrice,
        totalPrice,
      });

      clearCart();
      navigate('/orders', { state: { justPlacedId: data._id } });
    } catch (err) {
      setError(err.response?.data?.message || 'Could not place order');
    } finally {
      setPlacing(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="container">
        <p>Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>Checkout</h2>
      {error && <p className="error-text">{error}</p>}
      <div className="cart-layout">
        <form onSubmit={placeOrder} className="form">
          <h3>Shipping Address</h3>
          <label>Address</label>
          <input value={address} onChange={(e) => setAddress(e.target.value)} required />
          <label>City</label>
          <input value={city} onChange={(e) => setCity(e.target.value)} required />
          <label>Postal Code</label>
          <input
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
            required
          />
          <label>Country</label>
          <input value={country} onChange={(e) => setCountry(e.target.value)} required />

          <h3>Payment Method</h3>
          <label>
            <input
              type="radio"
              checked={paymentMethod === 'Cash on Delivery'}
              onChange={() => setPaymentMethod('Cash on Delivery')}
            />{' '}
            Cash on Delivery
          </label>
          <label>
            <input
              type="radio"
              checked={paymentMethod === 'Card (Demo)'}
              onChange={() => setPaymentMethod('Card (Demo)')}
            />{' '}
            Card (Demo — no real payment processed)
          </label>

          <button type="submit" className="btn btn-primary full-width" disabled={placing}>
            {placing ? 'Placing order...' : 'Place Order'}
          </button>
        </form>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          {cartItems.map((item) => (
            <p key={`${item.product}-${item.size}`}>
              {item.name} ({item.size}) x {item.qty} — ₹{(item.price * item.qty).toFixed(2)}
            </p>
          ))}
          <hr />
          <p>Items: ₹{itemsPrice.toFixed(2)}</p>
          <p>Shipping: ₹{shippingPrice.toFixed(2)}</p>
          <p className="total-line">Total: ₹{totalPrice.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
