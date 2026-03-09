import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { Mail, Lock, ArrowRight, ShieldCheck, User, ShoppingBag } from 'lucide-react';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(username, password);
  };

  return (
    <div className="auth-page-wrapper">
      {/* Left Side: Brand Section */}
      <div className="auth-brand-side">
        <div className="auth-brand-content">
          <div className="auth-brand-logo">DairyDash</div>
          <h1>Fresh Milk Delivered Every Morning</h1>
          <p>
            DairyDash connects local farms to your doorstep with reliable daily milk delivery and flexible subscriptions.
          </p>
          <div className="auth-brand-image">
            <img 
              src="https://images.unsplash.com/photo-1550583760-58688835c6e6?auto=format&fit=crop&q=80&w=800" 
              alt="Fresh Milk Pouring" 
            />
          </div>
        </div>
      </div>

      {/* Right Side: Login Card */}
      <div className="auth-form-side">
        <div className="auth-card">
          <h2>Welcome Back</h2>
          <p className="auth-card-subtitle">Log in to your account to manage your deliveries.</p>
          
          <form onSubmit={handleSubmit}>
            <div className="auth-input-group">
              <label htmlFor="username">Username or Email</label>
              <input
                type="text"
                id="username"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="auth-input-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="auth-links">
              <Link to="/register" className="auth-link">Create Account</Link>
              <Link to="#" className="auth-link">Forgot Password?</Link>
            </div>

            <button type="submit" className="btn btn-primary auth-btn-full">
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
