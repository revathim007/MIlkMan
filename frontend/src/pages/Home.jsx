import { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ArrowRight, 
  ShoppingCart,
  Mail,
  Phone,
  Instagram,
  Twitter,
  Facebook,
  MapPin
} from 'lucide-react';
import AuthContext from '../context/AuthContext';
import CartContext from '../context/CartContext';
import api from '../api/axios';

const Home = () => {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('products/');
        setProducts(response.data.slice(0, 8));
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFD] flex flex-col">
      {/* Premium Navbar */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100">
        <div className="lp-navbar">
          <Link to="/" className="lp-nav-left">
            <span className="text-3xl">🥛</span> DairyDash
          </Link>
          
          <div className="lp-nav-right">
            <Link to="/customer/products" className="btn-premium">Products</Link>
            {user ? (
              <>
                <Link to={user.role === 'admin' ? '/admin' : '/customer'} className="btn-premium">Dashboard</Link>
                <button onClick={logout} className="btn-premium" style={{ background: 'linear-gradient(135deg, #F43F5E 0%, #E11D48 100%)', boxShadow: '0 4px 14px rgba(244,63,94,0.3)' }}>Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-premium">Login</Link>
                <Link to="/register" className="btn-premium">
                  Get Started <ArrowRight size={18} />
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="page-container">
        <div className="hero-wrapper">
          <div className="hero-content">
            <h1>Fresh Dairy Products <br /> Delivered Every Morning</h1>
            <p className="hero-description">
              DairyDash connects local farms to your doorstep with reliable daily milk delivery subscriptions.
            </p>
            <Link to="/register" className="btn-premium" style={{ padding: '16px 40px', fontSize: '1.125rem' }}>
              Get Started <ArrowRight size={22} />
            </Link>

            <div className="hero-image-card">
              <img 
                src="/hero-milk.jpg" 
                alt="Fresh Milk Pouring" 
              />
            </div>
          </div>
        </div>

        {/* Contact Section Card */}
        <div className="contact-card-lp">
          <h2>Contact Us</h2>
          <div className="contact-items-row">
            <div className="contact-item-lp">
              <div className="contact-icon-lp">
                <Mail size={24} />
              </div>
              <div className="contact-info-lp">
                <label>Email</label>
                <a href="mailto:support@dairydash.com">support@dairydash.com</a>
              </div>
            </div>

            <div className="contact-item-lp">
              <div className="contact-icon-lp">
                <Phone size={24} />
              </div>
              <div className="contact-info-lp">
                <label>Phone</label>
                <span>+91 9765038373</span>
              </div>
            </div>

            <div className="contact-item-lp">
              <div className="contact-icon-lp">
                <MapPin size={24} />
              </div>
              <div className="contact-info-lp">
                <label>Address</label>
                <span>DairyDash Delivery Hub, Pune, Maharashtra</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Simple Footer */}
      <footer className="mt-auto py-8 text-center text-slate-400 font-medium">
        <p>© 2026 DairyDash — Freshness at your doorstep</p>
      </footer>
    </div>
  );
};

export default Home;
