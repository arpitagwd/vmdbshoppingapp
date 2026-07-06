import { useState, useContext } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';

  const submitHandler = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate(`/${redirect === '/' ? '' : redirect}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="container narrow">
      <h2>Sign In</h2>
      {error && <p className="error-text">{error}</p>}
      <form onSubmit={submitHandler} className="form">
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="btn btn-primary full-width">
          Sign In
        </button>
      </form>
      <p>
        New customer? <Link to="/register">Create an account</Link>
      </p>
      <p className="hint">Admin demo login: admin@example.com / admin123</p>
    </div>
  );
};

export default Login;
