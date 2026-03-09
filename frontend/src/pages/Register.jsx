import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    role: 'customer',
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('register/', formData);
      toast.success('Registration successful. Please login.');
      navigate('/login');
    } catch (error) {
      toast.error('Registration failed. Check inputs.');
    }
  };

  return (
    <div className="auth-page-wrapper">
      {/* Left Side: Brand Section */}
      <div className="auth-brand-side">
        <div className="auth-brand-content">
          <div className="auth-brand-logo">DairyDash</div>
          <h1>Join the Freshness Journey</h1>
          <p>
            Create an account to access premium organic milk and dairy products delivered straight from local farms to your doorstep.
          </p>
          <div className="auth-brand-image">
            <img 
              src="https://images.unsplash.com/photo-1528498033053-408133b9afaf?auto=format&fit=crop&q=80&w=800" 
              alt="Dairy Farm and Bottles" 
            />
          </div>
        </div>
      </div>

      {/* Right Side: Register Card */}
      <div className="auth-form-side">
        <div className="auth-card" style={{ maxWidth: '600px' }}>
          <h2>Create Account</h2>
          <p className="auth-card-subtitle">Fill in your details to start your subscription.</p>
          
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
              <div className="auth-input-group">
                <label htmlFor="username">Username</label>
                <input
                  type="text"
                  id="username"
                  placeholder="Choose a username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="auth-input-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="auth-input-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="auth-input-group">
                <label htmlFor="phone">Mobile Number</label>
                <input
                  type="text"
                  id="phone"
                  placeholder="+91 XXXX"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="auth-input-group md:col-span-2">
                <label htmlFor="address">Delivery Address</label>
                <textarea
                  id="address"
                  className="w-full bg-[#F8FAFC] border border-[#F1F5F9] rounded-[1.25rem] p-4 text-base font-semibold transition-all focus:outline-none focus:bg-white focus:border-[#3B82F6] focus:ring-4 focus:ring-[#3B82F6]/[0.08]"
                  placeholder="Flat, Street, Area..."
                  value={formData.address}
                  onChange={handleChange}
                  required
                  rows="3"
                />
              </div>
            </div>

            <div className="mt-4">
              <button type="submit" className="btn btn-primary auth-btn-full">
                Create Account
              </button>
            </div>
          </form>

          <div className="mt-8 text-center">
            <p className="text-slate-500 font-medium text-sm">
              Already have an account? <Link to="/login" className="auth-link ml-1">Log In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
