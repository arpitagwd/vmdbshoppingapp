import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import API from '../api/axios';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const location = useLocation();
  const justPlacedId = location.state?.justPlacedId;

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await API.get('/orders/myorders');
        setOrders(data);
      } catch (err) {
        setError('Could not load orders.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="container">
      <h2>My Orders</h2>
      {justPlacedId && (
        <p className="success-text">
          Order placed successfully! Order ID: {justPlacedId}
        </p>
      )}
      {loading && <p>Loading...</p>}
      {error && <p className="error-text">{error}</p>}
      {!loading && orders.length === 0 && <p>You have no orders yet.</p>}

      <div className="orders-list">
        {orders.map((order) => (
          <div className="order-card" key={order._id}>
            <div className="order-card-header">
              <span>Order #{order._id.slice(-8).toUpperCase()}</span>
              <span>{new Date(order.createdAt).toLocaleDateString()}</span>
            </div>
            <ul>
              {order.orderItems.map((item) => (
                <li key={item.product + item.size}>
                  {item.name} ({item.size}) x {item.qty}
                </li>
              ))}
            </ul>
            <div className="order-card-footer">
              <span>Total: ₹{order.totalPrice.toFixed(2)}</span>
              <span className={order.isDelivered ? 'success-text' : 'pending-text'}>
                {order.isDelivered ? 'Delivered' : 'Processing'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
