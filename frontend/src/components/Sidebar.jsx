import { NavLink, Link } from 'react-router-dom';
import { 
  Home, 
  User, 
  ShoppingBag, 
  LogOut, 
  LayoutDashboard, 
  List, 
  Users, 
  ClipboardList, 
  RefreshCw,
  ShoppingCart,
  ChevronRight,
  Package,
  Settings,
  Bell
} from 'lucide-react';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import CartContext from '../context/CartContext';

const Sidebar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);

  const adminLinks = [
    { to: '/admin', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { to: '/admin/customers', icon: <Users size={20} />, label: 'Customers' },
    { to: '/admin/categories', icon: <List size={20} />, label: 'Categories' },
    { to: '/admin/products', icon: <Package size={20} />, label: 'Products' },
    { to: '/admin/orders', icon: <ClipboardList size={20} />, label: 'Orders' },
    { to: '/admin/subscriptions', icon: <RefreshCw size={20} />, label: 'Subscriptions' },
  ];

  const customerLinks = [
    { to: '/customer', icon: <LayoutDashboard size={20} />, label: 'Overview' },
    { to: '/customer/products', icon: <ShoppingBag size={20} />, label: 'Marketplace' },
    { to: '/customer/subscriptions', icon: <RefreshCw size={20} />, label: 'Subscriptions' },
    { to: '/customer/orders', icon: <ClipboardList size={20} />, label: 'My Orders' },
    { to: '/customer/profile', icon: <User size={20} />, label: 'My Profile' },
  ];

  const links = user?.role === 'admin' ? adminLinks : customerLinks;

  return (
    <div className="sidebar">
      <div className="logo">
        <Link to="/" className="no-underline">
          <h2 className="tracking-tighter">DairyDash</h2>
        </Link>
      </div>
      
      {user?.role === 'customer' && (
        <div className="mb-12">
          <Link to="/customer/cart" className="flex items-center justify-between p-6 bg-blue-50/50 rounded-3xl text-blue-600 hover:bg-blue-600 hover:text-white transition-all no-underline border border-blue-100/50 group shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white text-blue-600 rounded-2xl flex items-center justify-center shadow-sm group-hover:bg-blue-500 group-hover:text-white transition-colors">
                <ShoppingCart size={22} />
              </div>
              <div>
                <span className="block font-black text-sm tracking-tight group-hover:text-white">Cart</span>
                <span className="block text-[10px] font-black uppercase tracking-widest opacity-60 group-hover:text-white">{cart.length} Items</span>
              </div>
            </div>
            <ChevronRight size={18} className="opacity-40 group-hover:translate-x-1 group-hover:opacity-100 transition-all" />
          </Link>
        </div>
      )}

      <nav className="flex-1">
        <div className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] mb-6 px-4">
          Navigation
        </div>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => (isActive ? 'active' : '')}
            end={link.to === '/admin' || link.to === '/customer'}
          >
            <span className="flex items-center justify-center w-5">{link.icon}</span>
            <span className="font-bold">{link.label}</span>
          </NavLink>
        ))}
      </nav>
      
      <div className="mt-auto pt-10 border-t border-gray-50 space-y-4">
        {/* User Info - No people images */}
        <div className="px-5 py-4 bg-slate-50 rounded-3xl flex items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-2xl border border-gray-100 flex items-center justify-center text-blue-600 font-black text-lg shadow-sm">
            {user?.username?.charAt(0).toUpperCase()}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-black text-slate-900 truncate">{user?.username}</p>
            <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">{user?.role}</p>
          </div>
        </div>
        <button onClick={logout} className="logout-btn w-full">
          <LogOut size={20} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
