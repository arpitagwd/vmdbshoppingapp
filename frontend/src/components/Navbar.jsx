import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
  const { userInfo, logout } = useContext(AuthContext);
  const { cartItems } = useContext(CartContext);
  const navigate = useNavigate();

  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          Threadly
        </Link>
        <nav className="nav-links">
          <Link to="/">Shop</Link>
          <Link to="/cart">Cart ({cartCount})</Link>
          {userInfo ? (
            <>
              <Link to="/orders">My Orders</Link>
              {userInfo.isAdmin && <Link to="/admin/add-product">Add Product</Link>}
              <span className="nav-user">Hi, {userInfo.name.split(' ')[0]}</span>
              <button className="link-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
